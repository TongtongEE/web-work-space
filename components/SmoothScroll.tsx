"use client";

import { useEffect } from "react";

/**
 * 마우스 휠 스크롤 감가속(관성) 효과.
 *
 * 휠 입력을 바로 반영하지 않고 "목표 위치"만 누적한 뒤, 매 프레임 현재 위치가
 * 목표를 향해 남은 거리의 일정 비율씩 따라가게 한다 → 빠르게 출발해 부드럽게 감속.
 * 네이티브 스크롤(window.scrollTo)을 그대로 쓰므로 sticky/fixed, IntersectionObserver
 * (Reveal 등), 앵커 이동은 기존대로 동작한다.
 *
 * 튜닝 값
 * - EASE    : 클수록 빨리 따라붙고(딱딱함), 작을수록 길게 미끄러진다(부드러움).
 * - WHEEL_MULTIPLIER : 휠 한 칸당 이동량 배율.
 */
const EASE = 6; // 초당 감쇠 계수 (60fps 기준 프레임당 약 10% 접근)
const WHEEL_MULTIPLIER = 1;

export default function SmoothScroll() {
  useEffect(() => {
    // 모션 최소화 설정 사용자는 기본 스크롤 유지
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let target = window.scrollY; // 도달하려는 위치
    let current = window.scrollY; // 지금 그려진 위치 (소수 포함)
    let rafId = 0;
    let lastTime = 0;

    const maxScroll = () =>
      document.documentElement.scrollHeight - window.innerHeight;

    const stop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const tick = (time: number) => {
      // 우리가 마지막으로 지정한 위치와 실제 위치가 다르면 외부 스크롤
      // (스크롤바 드래그, 키보드, 앵커/맨위로 이동 등)이 끼어든 것 → 양보하고 중단
      if (Math.abs(window.scrollY - current) > 2) {
        target = current = window.scrollY;
        stop();
        return;
      }

      const dt = Math.min((time - lastTime) / 1000, 0.05);
      lastTime = time;

      // 페이지 높이가 바뀌었을 수 있으므로 매 프레임 범위 보정
      target = Math.max(0, Math.min(target, maxScroll()));

      // 프레임률과 무관하게 동일한 감속 곡선 (지수 감쇠)
      current += (target - current) * (1 - Math.exp(-EASE * dt));

      if (Math.abs(target - current) < 0.5) {
        current = target;
        window.scrollTo(0, current);
        stop();
        return;
      }

      window.scrollTo(0, current);
      rafId = requestAnimationFrame(tick);
    };

    /** 휠 대상이 자체 세로 스크롤 영역 안에 있으면(해당 방향으로 더 움직일 수 있을 때) 네이티브에 맡긴다 */
    const insideScrollable = (el: EventTarget | null, deltaY: number) => {
      let node = el instanceof Element ? el : null;
      while (node && node !== document.body && node !== document.documentElement) {
        if (node.scrollHeight > node.clientHeight + 1) {
          const overflowY = getComputedStyle(node).overflowY;
          if (overflowY === "auto" || overflowY === "scroll") {
            const atTop = node.scrollTop <= 0;
            const atBottom =
              node.scrollTop + node.clientHeight >= node.scrollHeight - 1;
            if ((deltaY < 0 && !atTop) || (deltaY > 0 && !atBottom)) return true;
          }
        }
        node = node.parentElement;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented) return;
      // 핀치 줌(ctrl), 가로 스크롤(shift / 가로 제스처 — 캐러셀)은 건드리지 않음
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (insideScrollable(e.target, e.deltaY)) return;

      e.preventDefault();

      // deltaMode: 0=px, 1=line, 2=page
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 40;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      if (!rafId) {
        // 정지 상태에서 시작 — 현재 실제 위치 기준으로 동기화
        target = current = window.scrollY;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }

      target = Math.max(
        0,
        Math.min(target + delta * WHEEL_MULTIPLIER, maxScroll()),
      );
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      stop();
    };
  }, []);

  return null;
}
