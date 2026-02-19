"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { FiDatabase, FiLink2, FiSmartphone } from "react-icons/fi";

const processSteps = [
  {
    title: "🖼 템플릿 선택",
    description: "취향에 맞는 무드를 고르고, 우리 결혼식 분위기에 맞게 시작하세요.",
  },
  {
    title: "✏️ 정보 입력",
    description: "예식 일정, 장소, 인사말을 간결하게 입력하면 기본 구성이 완성됩니다.",
  },
  {
    title: "📤 링크 공유",
    description: "완성된 웹사이트 링크를 전달하고 하객 응답(RSVP)을 바로 받아보세요.",
  },
];

const trustPoints = [
  { label: "모바일 최적화", icon: FiSmartphone },
  { label: "링크 공유", icon: FiLink2 },
  { label: "데이터 보관", icon: FiDatabase },
];
const featureCapsules = [
  "✅ 참석 여부",
  "➕ 동반인 여부",
  "🍗 식사 선택",
  "🥗 식이 제한",
  "💬 축하 메시지",
  "💒 예식 참석",
  "🥂 피로연 참석",
  "📅 일정 안내",
];

const templates = [
  { title: "Classic Ivory", subtitle: "Ivory + serif, classic formal mood" },
  { title: "Modern Minimal", subtitle: "Clean grid, calm and modern tone" },
  { title: "Soft Romance", subtitle: "Blush palette, gentle romantic vibe" },
  { title: "Gold Signature", subtitle: "Gold accents, premium signature feel" },
  { title: "Garden Mood", subtitle: "Green notes, fresh outdoor atmosphere" },
  { title: "Evening Chic", subtitle: "Deep contrast, elegant evening style" },
];
const templateImages = [
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80",
];

const testimonials = [
  {
    quote: "토론토에 계신 가족들과 링크 하나로 빠르게 공유할 수 있어서 준비가 훨씬 수월했어요.",
    couple: "지은 & 민호",
    city: "Toronto",
  },
  {
    quote: "밴쿠버에 있는 친구들도 모바일에서 바로 확인하고 응답해줘서 일정 관리가 편했어요.",
    couple: "서아 & 태윤",
    city: "Vancouver",
  },
  {
    quote: "깔끔하고 고급스러운 분위기가 마음에 들었고, 캘거리 하객 응답도 한눈에 정리됐어요.",
    couple: "유진 & 도현",
    city: "Calgary",
  },
];

const finalBannerImage =
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=2200&q=80";

export default function HomeContent() {
  const revealRootRef = useRef<HTMLDivElement | null>(null);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollRafRef = useRef<number | null>(null);
  const initLockTimerRef = useRef<number | null>(null);
  const suppressClickUntilRef = useRef(0);
  const isPointerDraggingRef = useRef(false);
  const isCarouselInitializingRef = useRef(true);
  const [isCarouselDragging, setIsCarouselDragging] = useState(false);
  const [isHeroInView, setIsHeroInView] = useState(true);
  const blockSize = templates.length;
  const middleStartIndex = blockSize;
  const initialTemplateIndex = Math.max(
    0,
    templates.findIndex((template) => template.title === "Gold Signature"),
  );
  const initialCenteredIndex = middleStartIndex + initialTemplateIndex;
  const [centeredRenderIndex, setCenteredRenderIndex] = useState(initialCenteredIndex);
  const centeredRenderIndexRef = useRef(initialCenteredIndex);
  const loopedTemplates = useMemo(() => [...templates, ...templates, ...templates], []);
  const centerCarouselCard = (index: number, behavior: ScrollBehavior = "smooth") => {
    const container = carouselRef.current;
    const card = cardRefs.current[index];
    if (!container || !card) return;
    const containerRect = container.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const deltaToCenter =
      cardRect.left + cardRect.width / 2 - (containerRect.left + containerRect.width / 2);
    const rawTargetLeft = container.scrollLeft + deltaToCenter;
    const maxScrollLeft = container.scrollWidth - container.clientWidth;
    const targetLeft = Math.max(0, Math.min(rawTargetLeft, maxScrollLeft));

    container.scrollTo({ left: targetLeft, behavior });
  };

  useEffect(() => {
    const updateStickyVisibility = () => {
      setIsHeroInView(window.scrollY < 24);
    };

    updateStickyVisibility();
    window.addEventListener("scroll", updateStickyVisibility, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateStickyVisibility);
    };
  }, []);

  useEffect(() => {
    const root = revealRootRef.current;
    if (!root) return;

    const revealEls = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!revealEls.length) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const revealNow = (el: HTMLElement) => {
      el.classList.remove("opacity-0", "translate-y-5", "translate-y-4", "translate-y-3");
      el.classList.add("opacity-100", "translate-y-0");
    };

    if (reducedMotion) {
      revealEls.forEach((el) => {
        revealNow(el);
      });
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const target = entry.target as HTMLElement;
          revealNow(target);
          revealObserver.unobserve(target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
    );

    revealEls.forEach((el) => {
      const isInitiallyVisible = el.getBoundingClientRect().top <= window.innerHeight * 0.88;
      if (isInitiallyVisible) {
        revealNow(el);
        return;
      }
      revealObserver.observe(el);
    });

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    centeredRenderIndexRef.current = centeredRenderIndex;
  }, [centeredRenderIndex]);

  useEffect(() => {
    const container = carouselRef.current;
    if (!container) return;

    const findCenteredIndex = () => {
      const containerRect = container.getBoundingClientRect();
      const containerCenterX = containerRect.left + containerRect.width / 2;
      const preferredIndex = centeredRenderIndexRef.current;
      let nearestIndex = initialCenteredIndex;
      let nearestDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const cardRect = card.getBoundingClientRect();
        const cardCenterX = cardRect.left + cardRect.width / 2;
        const distance = Math.abs(cardCenterX - containerCenterX);
        const isBetterDistance = distance < nearestDistance;
        const isTie = Math.abs(distance - nearestDistance) < 0.5;
        const isCloserToPreferred =
          Math.abs(index - preferredIndex) < Math.abs(nearestIndex - preferredIndex);

        if (isBetterDistance || (isTie && isCloserToPreferred)) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });

      return nearestIndex;
    };

    const initialRafId = window.requestAnimationFrame(() => {
      isCarouselInitializingRef.current = true;
      centerCarouselCard(initialCenteredIndex, "auto");
      setCenteredRenderIndex(initialCenteredIndex);
      window.requestAnimationFrame(() => {
        centerCarouselCard(initialCenteredIndex, "auto");
        setCenteredRenderIndex(initialCenteredIndex);

        if (initLockTimerRef.current !== null) {
          window.clearTimeout(initLockTimerRef.current);
        }
        initLockTimerRef.current = window.setTimeout(() => {
          isCarouselInitializingRef.current = false;
        }, 350);
      });
    });

    const syncCenteredCard = () => {
      const nearestIndex = findCenteredIndex();
      setCenteredRenderIndex((prev) => (prev === nearestIndex ? prev : nearestIndex));
    };

    const handleScroll = () => {
      if (isCarouselInitializingRef.current) return;
      if (scrollRafRef.current !== null) return;
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null;
        syncCenteredCard();
      });
    };

    let pointerId: number | null = null;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;
    let hasDragged = false;

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      pointerId = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      startScrollLeft = container.scrollLeft;
      hasDragged = false;
      isPointerDraggingRef.current = false;
      setIsCarouselDragging(true);
      container.classList.add("cursor-grabbing");
      container.style.scrollSnapType = "none";
      if (container.setPointerCapture) {
        container.setPointerCapture(event.pointerId);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (pointerId === null || event.pointerId !== pointerId) return;
      const deltaX = event.clientX - startX;
      const deltaY = event.clientY - startY;
      if (Math.abs(deltaX) > 3) {
        hasDragged = true;
        isPointerDraggingRef.current = true;
      }
      if (!hasDragged) return;
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        container.scrollLeft = startScrollLeft - deltaX;
        event.preventDefault();
      }
    };

    const stopPointerDrag = (event: PointerEvent) => {
      if (pointerId === null || event.pointerId !== pointerId) return;
      pointerId = null;
      container.classList.remove("cursor-grabbing");
      container.style.scrollSnapType = "x mandatory";
      isPointerDraggingRef.current = false;
      setIsCarouselDragging(false);
      if (hasDragged) {
        suppressClickUntilRef.current = Date.now() + 220;
      }
      handleScroll();
    };

    container.addEventListener("scroll", handleScroll, { passive: true });
    container.addEventListener("pointerdown", handlePointerDown);
    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerup", stopPointerDrag);
    container.addEventListener("pointercancel", stopPointerDrag);

    return () => {
      window.cancelAnimationFrame(initialRafId);
      container.removeEventListener("scroll", handleScroll);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerup", stopPointerDrag);
      container.removeEventListener("pointercancel", stopPointerDrag);
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      if (initLockTimerRef.current !== null) {
        window.clearTimeout(initLockTimerRef.current);
      }
    };
  }, [initialCenteredIndex]);

  const getTemplateCardClassName = (index: number) => {
    const delta = index - centeredRenderIndex;
    const isCentered = delta === 0;
    const isNeighbor = Math.abs(delta) === 1;
    const transitionClass = isCarouselDragging
      ? "transition-none"
      : "transition duration-200 ease-out";
    const rotateClass =
      delta === -1
        ? "md:-rotate-2"
        : delta === 1
          ? "md:rotate-2"
          : delta < -1
            ? "md:-rotate-1"
            : delta > 1
              ? "md:rotate-1"
              : "md:rotate-0";

    if (isCentered) {
      return `w-64 shrink-0 snap-center rounded-3xl border bg-white/65 p-4 ${transitionClass} will-change-transform scale-[1.06] rotate-0 border-primary-dark/55 opacity-100 shadow-md shadow-primary/25 z-20`;
    }

    if (isNeighbor) {
      return `w-64 shrink-0 snap-center rounded-3xl border bg-white/65 p-4 ${transitionClass} will-change-transform scale-[0.95] border-primary/30 opacity-75 z-10 ${rotateClass}`;
    }

    return `w-64 shrink-0 snap-center rounded-3xl border bg-white/65 p-4 ${transitionClass} will-change-transform scale-[0.92] border-primary/20 opacity-55 z-0 ${rotateClass}`;
  };

  return (
    <main className="bg-[#F8F9F8] text-[#1F2933]">
      <header className="fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-6xl items-center justify-end px-4 pt-4 sm:px-8">
          <button
            type="button"
            aria-label="Open navigation menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-primary/30 bg-[#F8F9F8]/80 text-[#1F2933] shadow-sm shadow-black/10 backdrop-blur-md"
          >
            <span className="sr-only">메뉴 열기</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-5 w-5">
              <path d="M4 7h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M4 12h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              <path d="M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </header>
      <div ref={revealRootRef} className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-8 sm:pb-28 sm:pt-28 lg:px-12 md:w-[86%] md:max-w-[86%] md:px-0">
        <section className="pt-2 sm:pt-4">
          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#6B7280]">
            SOFTVOW
          </p>
          <h1 className="text-center text-3xl font-semibold leading-[1.25] tracking-tight text-[#1F2933] sm:text-5xl">
            <span className="text-primary-dark">두 사람의 시작을 담는</span> <br />
            가장 아름다운 초대 💍
          </h1>
          <p className="mt-3 text-center text-sm leading-relaxed text-[#6B7280] sm:text-base">
            청첩장부터 하객 응답까지, 한 번에 준비하세요.
          </p>
        </section>

        <section className="mt-12 sm:mt-14">
          <div className="overflow-visible">
            <div
              ref={carouselRef}
              className="overflow-x-auto overflow-y-visible snap-x snap-mandatory scroll-smooth px-[calc(50%-8rem)] py-5 select-none touch-pan-x md:cursor-grab [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden md:[scrollbar-width:auto] md:[-ms-overflow-style:auto] md:[&::-webkit-scrollbar]:h-2 md:[&::-webkit-scrollbar-thumb]:rounded-full md:[&::-webkit-scrollbar-thumb]:bg-primary/45 md:[&::-webkit-scrollbar-track]:bg-transparent"
            >
              <div className="flex w-max items-center gap-4">
                {loopedTemplates.map((template, index) => {
                  const isCenteredTemplate = index === centeredRenderIndex;
                  return (
                    <article
                      key={`${template.title}-${index}`}
                      ref={(el) => {
                        cardRefs.current[index] = el;
                      }}
                      onClick={() => {
                        if (Date.now() < suppressClickUntilRef.current) return;
                        if (isPointerDraggingRef.current) return;
                        setCenteredRenderIndex(index);
                        centerCarouselCard(index, "smooth");
                      }}
                      className={getTemplateCardClassName(index)}
                    >
                      <div
                        className="aspect-[4/5] rounded-2xl bg-cover bg-center"
                        style={{ backgroundImage: `url('${templateImages[index % templateImages.length]}')` }}
                      />
                      <p className="mt-3 text-sm font-semibold text-[#1F2933]">{template.title}</p>
                      <p className="mt-1 text-xs text-[#6B7280]">{template.subtitle}</p>
                      <div className="mt-3.5 flex justify-end">
                        <button
                          type="button"
                          className={`inline-flex items-center gap-1 text-xs font-medium text-[#6B7280] transition ${
                            isCenteredTemplate
                              ? "opacity-100 hover:text-primary-dark"
                              : "pointer-events-none opacity-0"
                          }`}
                        >
                          바로가기
                          <span aria-hidden>→</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="mt-8 flex w-full flex-col items-center justify-center gap-2 md:flex-row md:gap-3">
            <button className="inline-flex min-h-[52px] w-4/5 items-center justify-center gap-1 rounded-2xl bg-primary-cta px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-cta-hover active:bg-primary-cta/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F9F8] md:h-auto md:w-auto md:min-h-[52px] md:min-w-[190px] md:px-7 md:py-3">
              <span className="text-base">💌</span>
              <span>무료 시안 만들기</span>
            </button>
            <button className="min-h-[52px] w-4/5 rounded-2xl border border-primary-dark/45 bg-transparent px-6 py-3 text-sm font-medium text-primary-dark transition hover:bg-primary-light/70 hover:border-primary-dark/70 active:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F9F8] md:h-auto md:w-auto md:min-h-[52px] md:min-w-[190px] md:px-7 md:py-3">
              템플릿 둘러보기
            </button>
          </div>
        </section>

        <section className="pt-12 sm:pt-14">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">✨ 3단계 제작 프로세스</h2>
          <p className="mt-2 text-sm text-[#6B7280] sm:text-base">
            핵심 단계만 간결하게 따라가며 초대 페이지를 빠르게 완성하세요.
          </p>
          <div className="mt-7 mx-auto grid max-w-4xl justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <article
                key={step.title}
                className="w-[240px] overflow-hidden rounded-2xl border border-accent/10 bg-white/75 shadow-sm shadow-black/5"
              >
                <div className="h-[320px] w-full border-b border-accent/10 bg-[#EEF5F1]">
                  <div className="flex h-full w-full items-center justify-center">
                    <div className="inline-flex h-10 min-w-10 items-center justify-center rounded-full border border-primary/45 bg-white/85 px-3 text-[11px] font-semibold text-primary-dark">
                      0{index + 1}
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-semibold tracking-tight text-[#1F2933]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">{step.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          data-reveal
          className="mt-16 rounded-3xl border border-accent/10 bg-white/60 px-6 py-12 text-center opacity-0 translate-y-5 transition-all duration-700 ease-out sm:px-10 sm:py-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
            무료 시안(Free Preview)
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            결제 전 100% 무료로
            <br />
            청첩장을 제작해보세요 ✨
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#6B7280] sm:mx-auto sm:text-base">
            완성된 모습 그대로 미리 확인하고, 확신이 생기면 결제하세요.
          </p>
          <div className="mt-6 grid grid-cols-3 gap-2 text-center sm:flex sm:flex-wrap sm:justify-center sm:gap-2.5">
            {trustPoints.map((point) => {
              const Icon = point.icon;
              return (
              <span
                key={point.label}
                className="w-full rounded-full border border-accent/15 bg-white/60 px-2 py-2 text-xs font-medium text-[#6B7280] whitespace-nowrap transition hover:bg-primary-light/70 hover:border-primary/45 sm:w-auto sm:min-w-[116px] sm:px-4"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Icon className="h-3.5 w-3.5" aria-hidden />
                  <span>{point.label}</span>
                </span>
              </span>
              );
            })}
          </div>
          <button className="mt-5 min-h-[52px] w-full rounded-2xl bg-primary-cta px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-cta-hover hover:shadow-md hover:shadow-primary-cta/30 active:bg-primary-cta/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F9F8] md:mx-auto md:min-h-0 md:max-w-sm md:px-7 md:py-3.5">
            💌 무료 시안 만들기
          </button>
        </section>

        <section
          data-reveal
          className="mt-16 border-t border-accent/10 pt-14 opacity-0 translate-y-5 transition-all duration-700 ease-out sm:pt-16"
        >
          <div className="rounded-3xl border border-accent/10 bg-white/60 p-7 text-center shadow-sm shadow-black/5 sm:p-10 md:py-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B7280]">
              RSVP Dashboard
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              하객의 응답 현황을
              <br />
              실시간으로 확인하세요 📋
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#6B7280] sm:mx-auto sm:text-base">
              참석, 동반인, 식사 선택까지 자동 집계되어
              <br />
              응답 현황을 한눈에 파악할 수 있어요.
            </p>
            <div className="mt-6 w-full flex flex-wrap justify-center gap-2 px-0 sm:hidden">
              {featureCapsules.slice(0, 6).map((point) => (
                <span
                  key={point}
                  className="rounded-full border border-accent/15 bg-white/60 px-2.5 py-1.5 text-xs font-medium text-[#6B7280] transition hover:bg-primary-light/70 hover:border-primary/45"
                >
                  {point}
                </span>
              ))}
            </div>
            <div className="mt-6 hidden w-full flex-wrap justify-center gap-2 px-0 sm:flex lg:hidden">
              {featureCapsules.slice(0, 7).map((point) => (
                <span
                  key={point}
                  className="rounded-full border border-accent/15 bg-white/60 px-2.5 py-1.5 text-xs font-medium text-[#6B7280] transition hover:bg-primary-light/70 hover:border-primary/45"
                >
                  {point}
                </span>
              ))}
            </div>
            <div className="mt-6 hidden grid-cols-4 justify-items-center gap-3 px-0 lg:mx-auto lg:grid lg:w-fit">
              {featureCapsules.map((point) => (
                <span
                  key={point}
                  className="inline-flex h-8 w-[100px] items-center justify-center rounded-full border border-accent/15 bg-white/60 px-2 py-2 text-xs font-medium text-[#6B7280] transition hover:bg-primary-light/70 hover:border-primary/45"
                >
                  {point}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section
          data-reveal
          className="mt-16 border-t border-accent/10 pt-14 opacity-0 translate-y-5 transition-all duration-700 ease-out sm:pt-16"
        >
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">💌 SOFTVOW 커플 후기</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.couple} className="rounded-2xl border border-accent/10 bg-white/60 p-6">
                <blockquote className="text-sm leading-relaxed text-[#1F2933]">“{item.quote}”</blockquote>
                <figcaption className="mt-4 text-xs uppercase tracking-[0.16em] text-[#6B7280]">
                  {item.couple} · {item.city}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section
          data-reveal
          className="relative mt-16 overflow-hidden rounded-3xl border border-accent/10 px-6 py-12 text-[#F8F6F2] opacity-0 translate-y-5 transition-all duration-700 ease-out sm:px-10 sm:py-14"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${finalBannerImage}')` }}
          />
          <div className="absolute inset-0 bg-black/75" />
          <h2 className="relative z-10 text-center text-3xl font-semibold tracking-tight leading-[1.25] sm:text-4xl">
            오늘, 두 사람만의 <br /> 초대를 시작해 보세요 💌
          </h2>
          <button className="relative z-10 mt-8 mx-auto block w-full max-w-sm whitespace-nowrap rounded-2xl bg-white/95 px-7 py-3.5 text-sm font-medium text-primary-dark transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-dark">
            무료 시안 만들기
          </button>
        </section>
      </div>

      <div
        className={`fixed inset-x-0 bottom-0 z-50 px-4 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 transition-all duration-300 md:hidden ${
          isHeroInView
            ? "pointer-events-none translate-y-full opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <a
          href="#"
          className="mx-auto flex min-h-12 w-full max-w-3xl items-center justify-center rounded-xl bg-primary-cta px-6 text-sm font-medium text-white shadow-lg shadow-black/15 transition hover:bg-primary-cta-hover active:bg-primary-cta/95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#F8F9F8]"
        >
          무료 시안 제작하기
        </a>
      </div>
    </main>
  );
}
