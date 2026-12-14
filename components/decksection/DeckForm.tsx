"use client";

import { useId, useState, type FormEvent } from "react";

import { gaEvent } from "@/lib/gtag";
import { useLang } from "@/lib/i18n";
import { DECK_URL } from "@/lib/links";
import { PRIVACY_POLICY } from "@/lib/privacyPolicy";

/* ============================================================
   제품소개서 다운로드 양식
   ------------------------------------------------------------
   · 이름·회사명·이메일·전화번호(모두 필수) + 개인정보 수집·이용 동의(필수)
     + 마케팅 정보 수신 동의(선택)
   · 제출에 성공하면 제품소개서 PDF 를 바로 내려받는다.
   · 저장 위치: 이 사이트는 정적 배포(서버 없음)라서 입력값을 받아 줄 외부 주소가
     필요하다. .env 의 NEXT_PUBLIC_LEAD_ENDPOINT 에 주소(Google Apps Script 웹앱,
     Formspree 등)를 넣으면 그 주소로 POST(application/x-www-form-urlencoded) 한다.
     ※ 주소가 비어 있으면 입력값은 어디에도 저장되지 않고 다운로드만 진행된다.
   ============================================================ */

const LEAD_ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT ?? "";

type FieldKey = "name" | "company" | "email" | "phone";

const COPY = {
  KO: {
    required: "필수 입력항목",
    fields: {
      name: { label: "이름", hint: "이름을 입력해 주세요." },
      company: { label: "회사명", hint: "회사명을 입력해 주세요." },
      email: { label: "이메일", hint: "이메일을 입력해 주세요." },
      phone: {
        label: "전화번호",
        hint: "전화번호를 입력해 주세요. (숫자만 입력)",
      },
    },
    emailInvalid: "이메일 형식을 확인해 주세요.",
    phoneInvalid: "전화번호를 확인해 주세요. (숫자만 입력)",
    consentTitle: "개인정보 수집 및 이용 안내",
    consentRows: [
      ["수집 항목", "이름, 회사명, 이메일, 전화번호"],
      [
        "수집·이용 목적",
        "제품소개서 제공, 도입 상담 및 맞춤형 제안서·견적 안내, 문의 이력 관리 및 고객 응대",
      ],
      ["보유 및 이용 기간", "수집일로부터 1년 (경과 시 지체 없이 파기)"],
    ],
    consentRefuse:
      "귀하는 개인정보 수집 및 이용에 대한 동의를 거부할 권리가 있습니다. 다만 동의를 거부하실 경우 제품소개서 다운로드가 제한됩니다.",
    consent: "개인정보 수집 및 이용에 동의합니다.",
    consentTag: "[필수]",
    consentError: "개인정보 수집 및 이용에 동의해 주세요.",
    marketing:
      "포스트미의 신제품·이벤트 등 마케팅 정보 수신(이메일·문자·전화)에 동의합니다.",
    marketingTag: "[선택]",
    policyToggle: "개인정보처리방침 전문 보기",
    submit: "제품소개서 다운로드",
    sending: "전송 중…",
    sendError:
      "전송에 실패했습니다. 잠시 후 다시 시도해 주세요. 문제가 계속되면 info@cineticmotion.com 으로 문의해 주세요.",
    doneTitle: "감사합니다.",
    doneBody:
      "제품소개서 다운로드가 시작되었습니다. 다운로드가 시작되지 않으면 아래 버튼을 눌러 주세요.",
    doneButton: "제품소개서 다시 받기",
    devNotice:
      "개발 안내: NEXT_PUBLIC_LEAD_ENDPOINT 가 비어 있어 입력값이 저장되지 않습니다. (이 문구는 개발 서버에서만 보입니다)",
  },
  EN: {
    required: "Required fields",
    fields: {
      name: { label: "Name", hint: "Please enter your name." },
      company: { label: "Company", hint: "Please enter your company name." },
      email: { label: "Email", hint: "Please enter your email address." },
      phone: {
        label: "Phone",
        hint: "Please enter your phone number. (numbers only)",
      },
    },
    emailInvalid: "Please check the email format.",
    phoneInvalid: "Please check the phone number. (numbers only)",
    consentTitle: "Collection and use of personal information",
    consentRows: [
      ["Items collected", "Name, company, email, phone number"],
      [
        "Purpose",
        "Providing the product deck, consultation with tailored proposals and quotes, managing inquiry history and responding to customers",
      ],
      [
        "Retention period",
        "One year from the date of collection (destroyed without delay afterwards)",
      ],
    ],
    consentRefuse:
      "You have the right to refuse consent to the collection and use of your personal information. If you refuse, however, the product deck download will not be available.",
    consent: "I agree to the collection and use of my personal information.",
    consentTag: "[Required]",
    consentError:
      "Please agree to the collection and use of personal information.",
    marketing:
      "I agree to receive marketing information from POSTME, such as new products and events (email, text, phone).",
    marketingTag: "[Optional]",
    policyToggle: "View the full Privacy Policy",
    submit: "Download Product Deck",
    sending: "Sending…",
    sendError:
      "Submission failed. Please try again in a moment. If the problem continues, contact info@cineticmotion.com.",
    doneTitle: "Thank you.",
    doneBody:
      "Your product deck download has started. If it does not start, please use the button below.",
    doneButton: "Download again",
    devNotice:
      "Dev note: NEXT_PUBLIC_LEAD_ENDPOINT is empty, so submissions are not stored. (Shown on the dev server only)",
  },
} as const;

const FIELD_ORDER: FieldKey[] = ["name", "company", "email", "phone"];

const FIELD_ATTRS: Record<
  FieldKey,
  {
    type: string;
    autoComplete: string;
    inputMode?: "numeric" | "email";
    maxLength: number;
  }
> = {
  name: { type: "text", autoComplete: "name", maxLength: 50 },
  company: { type: "text", autoComplete: "organization", maxLength: 80 },
  email: {
    type: "email",
    autoComplete: "email",
    inputMode: "email",
    maxLength: 120,
  },
  phone: {
    type: "tel",
    autoComplete: "tel",
    inputMode: "numeric",
    maxLength: 15,
  },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** 파일 내려받기 시작 (임시 <a download> 클릭) */
function startDownload() {
  const a = document.createElement("a");
  a.href = DECK_URL;
  a.download = "";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/** 사이트 공용 버튼(ArrowButton 기본 블랙 타입)과 같은 크기·그림자·호버 동작 */
const PILL_BUTTON =
  "group inline-flex items-center gap-2.5 rounded-full bg-ink px-12 py-4 body-sm font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-out hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:scale-100";
const BTN_LABEL =
  "transition-transform duration-300 ease-out group-hover:translate-x-1";
const BTN_ARROW =
  "transition-transform duration-300 ease-out group-hover:translate-x-2";

export default function DeckForm() {
  const { lang } = useLang();
  const t = COPY[lang];
  const policy = PRIVACY_POLICY[lang];
  const uid = useId();

  const [values, setValues] = useState<Record<FieldKey, string>>({
    name: "",
    company: "",
    email: "",
    phone: "",
  });
  const [consent, setConsent] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [errors, setErrors] = useState<
    Partial<Record<FieldKey | "consent", string>>
  >({});
  const [status, setStatus] = useState<"idle" | "sending" | "error" | "done">(
    "idle",
  );

  const setField = (key: FieldKey, raw: string) => {
    // 전화번호는 숫자만 남긴다
    const value = key === "phone" ? raw.replace(/\D/g, "") : raw;
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Partial<Record<FieldKey | "consent", string>> = {};
    for (const key of FIELD_ORDER) {
      if (!values[key].trim()) next[key] = t.fields[key].hint;
    }
    if (!next.email && !EMAIL_RE.test(values.email.trim())) {
      next.email = t.emailInvalid;
    }
    if (!next.phone && (values.phone.length < 8 || values.phone.length > 15)) {
      next.phone = t.phoneInvalid;
    }
    if (!consent) next.consent = t.consentError;
    return next;
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const next = validate();
    setErrors(next);
    const firstBad = [...FIELD_ORDER, "consent" as const].find((k) => next[k]);
    if (firstBad) {
      document.getElementById(`${uid}-${firstBad}`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      if (LEAD_ENDPOINT) {
        const body = new URLSearchParams({
          form: "product-deck",
          name: values.name.trim(),
          company: values.company.trim(),
          email: values.email.trim(),
          phone: values.phone,
          privacy_consent: "Y",
          marketing_consent: marketing ? "Y" : "N",
          lang,
          page: window.location.href,
          submitted_at: new Date().toISOString(),
        });
        const res = await fetch(LEAD_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body,
        });
        if (!res.ok) throw new Error(`lead endpoint responded ${res.status}`);
      }
      // 개인정보는 GA 로 보내지 않는다 — 제출 사실과 언어만 기록
      gaEvent("generate_lead", { form: "product_deck", lang });
      setStatus("done");
      startDownload();
    } catch {
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div role="status" className="rounded-3xl bg-[#f5f5f5] p-8 md:p-10">
        <p className="text-2xl font-semibold text-ink">{t.doneTitle}</p>
        <p className="body-sm mt-3 text-ink-soft">{t.doneBody}</p>
        <div className="mt-8 flex justify-center">
          <a href={DECK_URL} download className={PILL_BUTTON}>
            <span className={BTN_LABEL}>{t.doneButton}</span>
            <span aria-hidden="true" className={BTN_ARROW}>
              →
            </span>
          </a>
        </div>
      </div>
    );
  }

  const inputCls = (bad: boolean) =>
    `mt-2 w-full rounded-xl border bg-white px-4 py-3.5 text-[16px] text-ink outline-none transition-colors placeholder:text-black/35 focus:border-ink ${
      bad ? "border-red-500" : "border-black/15"
    }`;

  return (
    <form onSubmit={onSubmit} noValidate>
      <p className="text-sm text-ink-soft">
        <span className="text-red-500">*</span> {t.required}
      </p>

      <div className="mt-5 flex flex-col gap-5">
        {FIELD_ORDER.map((key) => {
          const id = `${uid}-${key}`;
          const err = errors[key];
          return (
            <div key={key}>
              <label htmlFor={id} className="text-[15px] font-medium text-ink">
                {t.fields[key].label}{" "}
                <span className="text-red-500" aria-hidden="true">
                  *
                </span>
              </label>
              <input
                id={id}
                name={key}
                required
                {...FIELD_ATTRS[key]}
                value={values[key]}
                onChange={(e) => setField(key, e.target.value)}
                placeholder={t.fields[key].hint}
                aria-invalid={err ? true : undefined}
                aria-describedby={err ? `${id}-err` : undefined}
                className={inputCls(Boolean(err))}
              />
              {err && (
                <p id={`${id}-err`} className="mt-1.5 text-sm text-red-600">
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* 개인정보 수집·이용 고지 (요약) */}
      <div className="mt-8 rounded-2xl bg-[#f5f5f5] p-5 text-sm leading-relaxed text-ink-soft">
        <p className="font-semibold text-ink">{t.consentTitle}</p>
        <dl className="mt-3 flex flex-col gap-2">
          {t.consentRows.map(([k, v]) => (
            <div key={k} className="flex flex-col sm:flex-row sm:gap-3">
              <dt className="shrink-0 font-medium text-ink sm:w-32">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3">{t.consentRefuse}</p>

        {/* 개인정보처리방침 전문 (접기/펼치기) */}
        <details className="group mt-4 border-t border-black/10 pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-ink [&::-webkit-details-marker]:hidden">
            {t.policyToggle}
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-open:rotate-180"
            >
              ↓
            </span>
          </summary>
          <div
            data-lenis-prevent
            className="mt-4 max-h-80 overflow-y-auto overscroll-contain rounded-xl bg-white p-4 text-[13px] leading-relaxed"
          >
            <p className="text-base font-semibold text-ink">{policy.title}</p>
            {policy.intro.map((p) => (
              <p key={p} className="mt-2">
                {p}
              </p>
            ))}
            {policy.sections.map((s) => (
              <section key={s.title} className="mt-5">
                {/* 전역 h3 스타일(헤딩 폰트·큰 글자)을 본문 크기로 되돌린다 */}
                <h3 className="font-sans text-[13px] font-semibold leading-relaxed tracking-normal text-ink">
                  {s.title}
                </h3>
                {s.body?.map((p) => (
                  <p key={p} className="mt-1.5">
                    {p}
                  </p>
                ))}
                {s.items && (
                  <ul className="mt-1.5 list-disc pl-5">
                    {s.items.map((it) => (
                      <li key={it} className="mt-1">
                        {it}
                      </li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p) => (
                  <p key={p} className="mt-1.5">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </details>
      </div>

      {/* 동의 체크 */}
      <div className="mt-5 flex flex-col gap-3">
        <label className="flex cursor-pointer items-start gap-3 text-[15px] text-ink">
          <input
            id={`${uid}-consent`}
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (errors.consent) {
                setErrors((x) => ({ ...x, consent: undefined }));
              }
            }}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#333333]"
          />
          <span>
            <span className="font-medium">{t.consentTag}</span> {t.consent}
          </span>
        </label>
        {errors.consent && (
          <p
            id={`${uid}-consent-err`}
            className="-mt-1 pl-8 text-sm text-red-600"
          >
            {errors.consent}
          </p>
        )}
        <label className="flex cursor-pointer items-start gap-3 text-[15px] text-ink">
          <input
            type="checkbox"
            checked={marketing}
            onChange={(e) => setMarketing(e.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[#333333]"
          />
          <span>
            <span className="font-medium text-ink-soft">{t.marketingTag}</span>{" "}
            {t.marketing}
          </span>
        </label>
      </div>

      {/* 버튼 가운데 정렬 */}
      <div className="mt-8 flex justify-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className={PILL_BUTTON}
        >
          <span className={BTN_LABEL}>
            {status === "sending" ? t.sending : t.submit}
          </span>
          <span aria-hidden="true" className={BTN_ARROW}>
            →
          </span>
        </button>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm text-red-600">
          {t.sendError}
        </p>
      )}

      {process.env.NODE_ENV === "development" && !LEAD_ENDPOINT && (
        <p className="mt-4 rounded-lg bg-yellow-100 px-3 py-2 text-xs text-yellow-900">
          {t.devNotice}
        </p>
      )}
    </form>
  );
}
