import type { Lang } from "@/lib/lang";

/* ============================================================
   개인정보처리방침 — 제품소개서 다운로드 양식(/product-deck)에 표시
   ------------------------------------------------------------
   · 한국어 본문은 회사가 제공한 원문을 바탕으로 한다.
   · 원문과 달라진 곳은 아래 3곳이며 "[추가]" / "[수정]" 주석으로 표시했다.
       1) 1조 수집 방법 — 제품소개서 다운로드 양식 추가,
                          홈페이지 문의 양식(Wix)·메타(Meta) 리드 양식 삭제
                          (이 페이지는 그 두 경로와 별개라서)
       2) 2조 이용 목적 — 제품소개서 등 요청 자료 제공
       3) 2조 이용 목적 — (선택 동의 시) 마케팅 정보 안내
   · 5조는 원문 그대로다. 양식 입력값을 받는 외부 서비스
     (NEXT_PUBLIC_LEAD_ENDPOINT)가 정해지면, 그 업체를 수탁자로 5조에 적어야 한다.
   · 영어 본문은 한국어 원문의 번역이며, 해석이 다르면 한국어가 우선한다.
   · 문구를 고칠 때는 이 파일만 수정하면 된다.
   ============================================================ */

export type PolicySection = {
  title: string;
  /** 문단 */
  body?: string[];
  /** 글머리 항목 */
  items?: string[];
  /** 글머리 항목 뒤에 오는 문단 */
  after?: string[];
};

export type PrivacyPolicy = {
  title: string;
  intro: string[];
  sections: PolicySection[];
};

const KO: PrivacyPolicy = {
  title: "개인정보처리방침",
  intro: [
    "주식회사 씨네틱모션(이하 '회사')은 이용자의 개인정보를 소중히 다루며, 「개인정보 보호법」 등 관련 법령을 준수합니다.",
    "회사는 개인정보처리방침을 통하여 이용자께서 제공하시는 개인정보가 어떠한 용도와 방식으로 이용되고 있으며, 개인정보보호를 위해 어떠한 조치가 취해지고 있는지 알려드립니다.",
  ],
  sections: [
    {
      title: "1. 수집하는 개인정보 항목 및 수집 방법",
      body: [
        "회사는 AI 로봇카메라 솔루션(RADIUS, POST-ME 등) 도입 상담, 견적 및 제안서 안내, 고객 문의 응대를 위하여 아래와 같은 개인정보를 수집할 수 있습니다.",
      ],
      items: [
        "수집 항목: 회사명, 담당자명(이름), 전화번호, 이메일 주소, 기타 문의 및 상담 과정에서 이용자가 입력하거나 선택한 정보(공간 유형, 희망 도입 형태, 예상 도입 시기 등)",
        // [수정] 원문: "홈페이지 문의 양식, 메타(Meta) 리드 양식(인스턴트 양식), 이메일 및 유선 상담 과정"
        "수집 방법: 홈페이지 제품소개서 다운로드 양식, 이메일 및 유선 상담 과정",
      ],
    },
    {
      title: "2. 개인정보의 수집 및 이용 목적",
      body: ["회사는 수집한 개인정보를 다음의 목적을 위해서만 이용합니다."],
      items: [
        // [추가]
        "제품소개서 등 요청 자료 제공",
        "AI 로봇카메라 솔루션 도입 상담 및 맞춤형 제안서·견적 안내",
        "팝업, 매장, 행사 등 공간 적용 가능 여부 검토 및 일정 조율",
        "문의 이력 관리 및 고객 응대",
        // [추가]
        "(선택 동의 시) 신제품·서비스·이벤트 등 마케팅 정보 안내",
      ],
    },
    {
      title: "3. 개인정보의 보유 및 이용 기간",
      body: [
        "회사는 개인정보 수집 및 이용 목적이 달성된 후에는 해당 정보를 지체 없이 파기합니다.",
      ],
      items: [
        "원칙: 수집일로부터 1년 경과 시 지체 없이 파기",
        "예외: 상담을 통해 별도 계약이 체결되는 경우 관련 법령 및 계약 조건에 따라 보관·관리하며, 관계 법령에 의해 보존할 필요가 있는 경우 해당 법령에서 정한 기간 동안 보관합니다.",
      ],
    },
    {
      title: "4. 개인정보의 파기절차 및 방법",
      body: [
        "회사는 보유 기간이 경과하거나 처리 목적이 달성된 개인정보는 재생할 수 없는 방법으로 파기합니다.",
      ],
      items: [
        "전자적 파일 형태: 복구 및 재생이 불가능한 기술적 방법을 사용하여 영구 삭제",
        "출력물·문서 형태: 분쇄기로 분쇄하거나 소각하여 파기",
      ],
    },
    {
      title: "5. 개인정보의 제3자 제공 및 처리위탁",
      body: [
        "회사는 원칙적으로 이용자의 개인정보를 외부에 제공하지 않습니다. 다만, 법령에 근거가 있거나 원활한 서비스 운영·상담 응대를 위해 별도의 처리위탁 또는 제3자 제공이 필요한 경우 관련 법령에 따라 사전에 고지하거나 동의를 받습니다.",
      ],
    },
    {
      title: "6. 정보주체의 권리·의무 및 행사 방법",
      body: [
        "이용자(정보주체)는 언제든지 회사에 대해 개인정보 열람·정정·삭제·처리정지 요구 등의 권리를 행사할 수 있습니다. 권리 행사는 아래 문의처를 통해 서면, 이메일, 전화 등으로 요청하실 수 있으며, 회사는 지체 없이 필요한 조치를 취합니다.",
      ],
    },
    {
      title: "7. 개인정보의 안전성 확보조치",
      body: [
        "회사는 개인정보의 분실·도난·유출·위조·변조 또는 훼손을 방지하기 위하여 접근 권한 관리, 비밀번호/계정 관리, 내부 관리 기준 운영 등 필요한 안전성 확보조치를 취하고 있습니다.",
      ],
    },
    {
      title: "8. 개인정보 보호책임자 및 문의처",
      body: [
        "개인정보 처리와 관련한 문의, 열람·정정·삭제 요청 및 불만 처리는 아래 연락처로 문의해 주시기 바랍니다.",
      ],
      items: [
        "상호명: 주식회사 씨네틱모션",
        "개인정보 보호책임자 / 담당부서: 마케팅팀",
        "연락처: 0507-1389-3478",
        "이메일: info@cineticmotion.com",
      ],
    },
    {
      title: "9. 개인정보처리방침의 변경",
      body: [
        "이 개인정보처리방침은 법령이나 회사 정책 변경에 따라 수정될 수 있으며, 변경 사항이 발생하는 경우 홈페이지 공지 또는 페이지 업데이트를 통해 안내합니다.",
      ],
      items: ["시행일자: 2026년 11월 19일"],
    },
  ],
};

const EN: PrivacyPolicy = {
  title: "Privacy Policy",
  intro: [
    "Cinetic Motion Inc. (the “Company”) values your personal information and complies with the Personal Information Protection Act of Korea and other applicable laws.",
    "Through this Privacy Policy, the Company explains how the personal information you provide is used and what measures are taken to protect it. This is a translation of the Korean policy; if the two differ, the Korean version prevails.",
  ],
  sections: [
    {
      title: "1. Personal information collected and how it is collected",
      body: [
        "The Company may collect the following personal information to provide consultation on adopting its AI robot-camera solutions (RADIUS, POST-ME, etc.), to send quotes and proposals, and to respond to inquiries.",
      ],
      items: [
        "Items collected: company name, contact person's name, phone number, email address, and other information you enter or select during an inquiry or consultation (type of space, preferred form of adoption, expected timing, etc.)",
        "How it is collected: website product deck download form, and email or phone consultations",
      ],
    },
    {
      title: "2. Purposes of collection and use",
      body: [
        "The Company uses the personal information it collects only for the following purposes.",
      ],
      items: [
        "Providing requested materials such as the product deck",
        "Consultation on adopting the AI robot-camera solutions and sending tailored proposals and quotes",
        "Reviewing whether the solution fits a space such as a pop-up, store or event, and coordinating schedules",
        "Managing inquiry history and responding to customers",
        "(Only with optional consent) Sending marketing information about new products, services and events",
      ],
    },
    {
      title: "3. Retention period",
      body: [
        "The Company destroys personal information without delay once the purpose of collection and use has been achieved.",
      ],
      items: [
        "Principle: destroyed without delay one year after the date of collection",
        "Exception: if a separate contract is concluded following consultation, the information is kept and managed in accordance with applicable laws and the terms of the contract; where retention is required by law, it is kept for the period set by that law.",
      ],
    },
    {
      title: "4. Destruction procedure and method",
      body: [
        "Personal information whose retention period has expired or whose purpose has been achieved is destroyed in a way that cannot be restored.",
      ],
      items: [
        "Electronic files: permanently deleted using technical methods that make recovery impossible",
        "Printouts and documents: shredded or incinerated",
      ],
    },
    {
      title: "5. Provision to third parties and outsourcing of processing",
      body: [
        "As a rule, the Company does not provide your personal information to outside parties. Where the law so provides, or where outsourcing or third-party provision is needed for smooth service operation and consultation, the Company will notify you or obtain your consent in advance as required by law.",
      ],
    },
    {
      title: "6. Your rights and how to exercise them",
      body: [
        "You may at any time ask the Company to let you access, correct or delete your personal information, or to suspend its processing. Requests can be made in writing, by email or by phone through the contact below, and the Company will take the necessary steps without delay.",
      ],
    },
    {
      title: "7. Security measures",
      body: [
        "To prevent loss, theft, leakage, forgery, alteration or damage of personal information, the Company manages access rights, passwords and accounts, and operates internal management standards.",
      ],
    },
    {
      title: "8. Privacy officer and contact",
      body: [
        "For questions about the processing of personal information, requests for access, correction or deletion, and complaints, please use the contact below.",
      ],
      items: [
        "Company: Cinetic Motion Inc.",
        "Privacy officer / department: Marketing Team",
        "Phone: +82-507-1389-3478",
        "Email: info@cineticmotion.com",
      ],
    },
    {
      title: "9. Changes to this Privacy Policy",
      body: [
        "This Privacy Policy may be revised following changes in the law or Company policy. Any changes will be announced through a website notice or an update to this page.",
      ],
      items: ["Effective date: November 19, 2026"],
    },
  ],
};

export const PRIVACY_POLICY: Record<Lang, PrivacyPolicy> = { KO, EN };
