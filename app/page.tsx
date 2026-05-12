"use client";

import { useState } from "react";

const years = Array.from({ length: 50 }, (_, i) => String(1980 + i));
const months = Array.from({ length: 12 }, (_, i) =>
  String(i + 1).padStart(2, "0")
);
const days = Array.from({ length: 31 }, (_, i) =>
  String(i + 1).padStart(2, "0")
);

const steps = [
  {
    step: 1,
    phase: "입국 전 필수 준비",
    title: "비자(D-2) 신청 안내",
    links: [
      { label: "하이코리아(Hi Korea)", sub: "외국인 전용 전자정부", url: "https://www.hikorea.go.kr/Main.pt" },
    ],
    description:
      "한국 유학의 첫 시작은 비자 신청입니다. 입학허가서와 필요 서류를 확인하고, 공식 전자정부 사이트에서 절차를 진행할 수 있도록 안내합니다.",
    checklist: ["표준입학허가서 확인", "여권 및 증명사진 준비", "비자 신청 서류 점검"],
  },
  {
    step: 2,
    phase: "입국 전 필수 준비",
    title: "표준입학허가서 확인",
    links: [{ label: "해당 대학 입학처", sub: "대학별 공식 입학 안내", url: "#" }],
    description:
      "대학별 입학처에서 표준입학허가서 발급 여부와 추가 제출 서류를 확인합니다.",
    checklist: ["입학처 공지 확인", "이메일 수신 여부 확인", "원본/사본 필요 여부 확인"],
  },
  {
    step: 3,
    phase: "입국 전 필수 준비",
    title: "항공권 및 숙소 예약",
    links: [{ label: "트립닷컴(Trip.com)", sub: "항공권·숙소 예약", url: "https://kr.trip.com/flights/?allianceid=14887&sid=1621821&ppcid=ckid-_adid-_akid-_adgid-&utm_source=google&utm_medium=cpc&utm_campaign=20263098854&gclsrc=aw.ds&gad_source=1&gad_campaignid=20263095287&gbraid=0AAAAABn2eFKAiRgqwxAyNpWmTNpPPS3J2&gclid=Cj0KCQjw_IXQBhCkARIsADqELbIEVBsmI73pKivL-PJ_YYp_Sh8Os3NGIAeaZRLfwF_iJdaau_PmExQaAn6PEALw_wcB" }],
    description:
      "입국 일정에 맞춰 항공권과 초기 숙소를 예약합니다. 중국 유학생에게 익숙한 결제 수단과 예약 흐름을 고려합니다.",
    checklist: ["입국 날짜 확정", "공항 도착 시간 확인", "첫 숙소 주소 저장"],
  },
  {
    step: 4,
    phase: "한국 도착 직후 세팅",
    title: "검역 정보 입력(Q-code)",
    links: [{ label: "질병관리청 Q-code", sub: "입국 검역 정보 입력", url: "https://qcode.kdca.go.kr/qco/index.do" }],
    description:
      "입국 시 필요한 검역 정보를 미리 입력해 공항 절차를 빠르게 진행할 수 있도록 돕습니다.",
    checklist: ["여권 정보 입력", "체류지 주소 입력", "QR 코드 저장"],
  },
  {
    step: 5,
    phase: "한국 도착 직후 세팅",
    title: "유심(USIM) 개통",
    links: [{ label: "Woori Mobile", sub: "외국인 유심 개통", url: "https://www.woorimobile.kr" }],
    description:
      "한국 생활의 첫 연결은 휴대폰입니다. 외국인 유학생이 사용하기 쉬운 유심 개통 경로를 안내합니다.",
    checklist: ["여권 준비", "체류지 주소 확인", "요금제 비교"],
  },
  {
    step: 6,
    phase: "한국 도착 직후 세팅",
    title: "은행 계좌 개설",
    links: [{ label: "하나은행 외국인 전용 서비스", sub: "외국인 금융 서비스", url: "https://www.hanabank.com" }],
    description:
      "생활비 송금, 등록금 납부, 체크카드 사용을 위해 은행 계좌 개설 절차를 안내합니다.",
    checklist: ["여권 준비", "재학 증명 서류 확인", "외국인 전용 창구 확인"],
  },
  {
    step: 7,
    phase: "한국 도착 직후 세팅",
    title: "외국인 등록증(ARC) 방문 예약",
    links: [{ label: "하이코리아 방문예약", sub: "외국인 등록 예약", url: "https://www.hikorea.go.kr/resv/ResvIntroR.pt" }],
    description:
      "한국 장기 체류의 핵심 단계입니다. 예약 없이 방문이 어려울 수 있으므로 반드시 사전 예약을 안내합니다.",
    checklist: ["방문 예약", "증명사진 준비", "체류지 입증 서류 준비"],
  },
  {
    step: 8,
    phase: "학교 및 생활 적응",
    title: "학사 시스템 로그인",
    links: [{ label: "대학 포털", sub: "학교별 통합정보시스템", url: "#" }],
    description:
      "수강신청, 등록금, 성적 확인을 위해 학교 통합정보시스템에 접속합니다.",
    checklist: ["학번 확인", "초기 비밀번호 설정", "수강신청 일정 확인"],
  },
  {
    step: 9,
    phase: "학교 및 생활 적응",
    title: "한국어 능력 시험(TOPIK) 신청",
    links: [{ label: "TOPIK 공식 홈페이지", sub: "한국어능력시험 접수", url: "https://www.topik.go.kr/TWMAIN/TWMAIN0010.do" }],
    description:
      "장학금, 졸업요건, 취업 준비에 필요한 TOPIK 시험 정보를 확인합니다.",
    checklist: ["시험 일정 확인", "접수 기간 확인", "응시료 결제"],
  },
  {
    step: 10,
    phase: "학교 및 생활 적응",
    title: "건강보험료 납부 확인",
    links: [{ label: "국민건강보험공단", sub: "외국인 건강보험 확인", url: "https://www.nhis.or.kr/nhis/index.do" }],
    description:
      "외국인 유학생의 건강보험 가입 및 납부 상태를 확인합니다.",
    checklist: ["가입 여부 확인", "납부 금액 확인", "자동이체 여부 확인"],
  },
  {
    step: 11,
    phase: "학교 및 생활 적응",
    title: "국가 장학금 확인",
    links: [
      { label: "한국장학재단", sub: "국내 장학금 정보 확인", url: "https://www.kosaf.go.kr/ko/main.do" },
      { label: "GKS", sub: "Global Korea Scholarship", url: "https://www.studyinkorea.go.kr/ko/main.do" },
    ],
    description:
      "외국인 유학생이 신청 가능한 장학금과 지원 조건을 확인합니다.",
    checklist: ["지원 자격 확인", "성적 기준 확인", "제출 서류 준비"],
  },
  {
    step: 12,
    phase: "심화 정착 및 커뮤니티",
    title: "배달 및 쇼핑앱 본인인증",
    links: [{ label: "생활 인증 가이드", sub: "배달·쇼핑앱 인증", url: "#" }],
    description:
      "한국 생활에서 자주 쓰는 배달·쇼핑앱 이용을 위한 본인인증 절차를 안내합니다.",
    checklist: ["휴대폰 본인인증", "주소 등록", "결제수단 연결"],
  },
  {
    step: 13,
    phase: "심화 정착 및 커뮤니티",
    title: "주거지 확정 및 전입신고",
    links: [{ label: "정부24 전입신고", sub: "주소 이전 신고", url: "https://plus.gov.kr" }],
    description:
      "보증금 보호와 안정적인 거주를 위해 전입신고 절차를 확인합니다.",
    checklist: ["계약서 확인", "주소지 등록", "전입신고 완료"],
  },
  {
    step: 14,
    phase: "심화 정착 및 커뮤니티",
    title: "아르바이트 허가 신청",
    links: [{ label: "하이코리아 시간제 취업 허가", sub: "유학생 아르바이트 허가", url: "https://www.hikorea.go.kr/Main.pt" }],
    description:
      "유학생이 합법적으로 아르바이트를 하기 위한 시간제 취업 허가 절차를 안내합니다.",
    checklist: ["근로 장소 확인", "학교 승인 여부 확인", "허가 신청"],
  },
  {
  step: 15,
  phase: "심화 정착 및 커뮤니티",
  title: "AI가 찾아주는 선배 후기",
  links: [{ label: "KOCO 커뮤니티", sub: "선배 후기·지역 정보", url: "community" }],
  description:
    "실제 유학생들의 후기를 기반으로 나에게 맞는 정착 팁과 지역 정보를 확인합니다.",
  checklist: ["지역 선택", "학교 선택", "선배 후기 확인"],
},
];

const communityCards = [
  {
    title: "학교별 선배 후기",
    desc: "학교별 유학생 선배들의 실제 정착 경험을 모아볼 수 있어요.",
    tag: "Campus Review",
  },
  {
    title: "지역 생활 가이드",
    desc: "서울, 신촌, 대림, 건대입구, 안성처럼 유학생이 자주 머무는 지역의 생활 정보를 정리합니다.",
    tag: "Local Guide",
  },
  {
    title: "중고거래",
    desc: "책상, 의자, 전공책, 전자기기처럼 유학생에게 필요한 생활 물품을 쉽게 나누고 찾을 수 있어요.",
    tag: "Secondhand",
  },
  {
    title: "AI 후기 요약",
    desc: "수많은 후기를 직접 읽지 않아도, KOCO가 핵심만 요약해 가장 필요한 정보를 보여줍니다.",
    tag: "AI Summary",
  },
];
export default function Home() {
  const [screen, setScreen] = useState<
    "home" | "profile" | "roadmap" | "community" | "about"
  >("home");
  const [currentStep, setCurrentStep] = useState(0);
  const [name, setName] = useState("");
  const [birth, setBirth] = useState({ year: "", month: "", day: "" });
  const [language, setLanguage] = useState<"KR" | "CN" | "EN">("KR");

  const current = steps[currentStep];
  const settlementRate = Math.round(((currentStep + 1) / steps.length) * 100);

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      {screen === "home" && (
        <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.22),transparent_45%)]" />
          <div className="absolute top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl" />

          <div className="relative z-10">
            <p className="mb-6 text-sm tracking-[0.4em] text-blue-300">
              KOREA CONNECTION
            </p>

            <h1 className="koco-glitter text-7xl font-black tracking-tight md:text-9xl">
              KOCO
            </h1>

            <p className="mt-5 text-2xl font-semibold text-rose-400 md:text-3xl">
              你的韩国留学全能秘书
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-zinc-300">
  <div className="flex items-center gap-2">
    <span className="text-2xl text-blue-400">⌘</span>
    <span className="text-lg font-medium">15단계 로드맵</span>
  </div>

  <div className="hidden h-5 w-px bg-white/10 md:block" />

  <div className="flex items-center gap-2">
    <span className="text-2xl text-blue-400">↗</span>
    <span className="text-lg font-medium">공식 절차 연결</span>
  </div>

  <div className="hidden h-5 w-px bg-white/10 md:block" />

  <div className="flex items-center gap-2">
    <span className="text-2xl text-blue-400">✦</span>
    <span className="text-lg font-medium">AI 후기 요약</span>
  </div>
</div>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                onClick={() => setScreen("profile")}
                className="rounded-full bg-blue-600 px-8 py-4 text-sm font-bold tracking-wide text-white shadow-[0_0_35px_rgba(37,99,235,0.7)] transition hover:bg-blue-500"
              >
                15단계 로드맵 시작하기
              </button>

              <button
                onClick={() => setScreen("about")}
                className="rounded-full border border-white/15 px-8 py-4 text-sm font-bold tracking-wide text-zinc-200 transition hover:border-blue-400 hover:text-blue-300"
              >
                KOCO 소개 보기
              </button>
            </div>

            <button
              onClick={() => setScreen("community")}
              className="mx-auto mt-12 block w-full max-w-xl rounded-[2rem] border border-blue-400/20 bg-white/[0.04] p-6 text-left backdrop-blur-xl transition hover:border-blue-400 hover:bg-blue-500/10"
            >
              <div className="flex items-center justify-between gap-6">
                <div>
                  <p className="text-xs font-bold tracking-[0.25em] text-blue-300">
                    KOCO COMMUNITY
                  </p>
                  <h3 className="mt-3 text-2xl font-black">
                    유학생 커뮤니티로 이동하기
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">
                    선배 후기, 학교별 생활 정보, 지역 맛집·카페 추천까지 한곳에서 확인하세요.
                  </p>
                </div>
                <span className="text-3xl text-blue-300">→</span>
              </div>
            </button>
          </div>

          <div className="absolute bottom-10 text-xs tracking-[0.3em] text-zinc-500">
            CONNECTING STUDENTS TO KOREA
          </div>
        </section>
      )}

      {screen === "profile" && (
        <section className="relative flex min-h-screen items-center justify-center px-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.18),transparent_45%)]" />

          <div className="relative z-10 w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 shadow-[0_0_80px_rgba(37,99,235,0.15)] backdrop-blur-xl">
            <p className="text-center text-sm tracking-[0.4em] text-blue-300">KOCO</p>
            <h2 className="mt-4 text-center text-3xl font-bold">기본 인적사항</h2>
            <p className="mt-3 text-center text-sm leading-6 text-zinc-400">
              맞춤형 정착 로드맵을 제공하기 위해 기본 정보를 입력해주세요.
            </p>

            <div className="mt-8 space-y-4">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="이름"
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-400"
              />

              <select className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition focus:border-blue-400">
                <option>성별 선택</option>
                <option>남성</option>
                <option>여성</option>
                <option>기타 / 선택 안 함</option>
              </select>

              <input
                placeholder="학교"
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition placeholder:text-zinc-600 focus:border-blue-400"
              />

              <div>
                <p className="mb-3 text-sm font-semibold text-zinc-300">생년월일</p>
                <div className="grid grid-cols-3 gap-3">
                  <select
                    value={birth.year}
                    onChange={(e) => setBirth({ ...birth, year: e.target.value })}
                    className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-white outline-none focus:border-blue-400"
                  >
                    <option>년</option>
                    {years.map((year) => (
                      <option key={year}>{year}</option>
                    ))}
                  </select>

                  <select
                    value={birth.month}
                    onChange={(e) => setBirth({ ...birth, month: e.target.value })}
                    className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-white outline-none focus:border-blue-400"
                  >
                    <option>월</option>
                    {months.map((month) => (
                      <option key={month}>{month}</option>
                    ))}
                  </select>

                  <select
                    value={birth.day}
                    onChange={(e) => setBirth({ ...birth, day: e.target.value })}
                    className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-white outline-none focus:border-blue-400"
                  >
                    <option>일</option>
                    {days.map((day) => (
                      <option key={day}>{day}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <button
              onClick={() => setScreen("roadmap")}
              className="mt-8 w-full rounded-2xl bg-blue-600 py-4 font-bold text-white shadow-[0_0_35px_rgba(37,99,235,0.5)] transition hover:bg-blue-500"
            >
              나의 로드맵 생성하기
            </button>
          </div>
        </section>
      )}

      {screen === "roadmap" && (
        <section className="relative min-h-screen px-6 py-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.14),transparent_50%)]" />

          <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col">
           <header className="flex items-center justify-between gap-4">
  <button
    onClick={() => setScreen("home")}
    className="text-sm text-zinc-500 transition hover:text-white"
  >
    ← 처음으로
  </button>

  <div className="text-center">
    <p className="koco-glitter text-2xl font-black tracking-tight">KOCO</p>
    <p className="mt-1 text-xs text-rose-400">你的韩国留学全能秘书</p>
  </div>

  <div className="flex items-center gap-4">
    <div className="hidden text-right text-sm text-zinc-500 md:block">
      {name ? `${name}님 반갑습니다` : "반갑습니다"}
      <br />
      <span>{current.step} / 15</span>
    </div>

    <div className="flex rounded-full border border-white/10 bg-white/[0.04] p-1 text-xs font-bold text-zinc-400 backdrop-blur-xl">
      {(["KR", "CN", "EN"] as const).map((lang) => (
        <button
          key={lang}
          onClick={() => setLanguage(lang)}
          className={`rounded-full px-3 py-2 transition ${
            language === lang
              ? "bg-blue-600 text-white shadow-[0_0_18px_rgba(37,99,235,0.55)]"
              : "hover:text-blue-300"
          }`}
        >
          {lang}
        </button>
      ))}
    </div>
  </div>
</header>
            <div className="mt-8">
  <div className="mb-3 flex items-center justify-between">
    <p className="text-sm font-semibold text-zinc-400">
      나의 정착률{" "}
      <span className="text-blue-300">{settlementRate}%</span>
    </p>

    <p className="text-sm text-zinc-500">
      STEP {current.step} / {steps.length}
    </p>
  </div>

  <div className="h-2 overflow-hidden rounded-full bg-white/10">
    <div
      className="h-full rounded-full bg-blue-500 transition-all duration-500 shadow-[0_0_18px_rgba(59,130,246,0.8)]"
      style={{ width: `${settlementRate}%` }}
    />
  </div>
</div>

            <div className="grid flex-1 items-center gap-8 py-10 md:grid-cols-[120px_1fr_120px]">
              <button
                onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
                disabled={currentStep === 0}
                className="hidden h-32 flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-blue-400 hover:text-blue-300 disabled:opacity-20 md:flex"
              >
                <span className="text-3xl">←</span>
                <span className="mt-2 text-sm">이전</span>
              </button>

              <article className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-8 shadow-[0_0_90px_rgba(37,99,235,0.12)] backdrop-blur-xl md:p-12">
                <p className="text-sm font-semibold tracking-[0.25em] text-blue-300">
                  {current.phase}
                </p>

                <div className="mt-6">
                  <p className="text-sm text-zinc-500">STEP {current.step}</p>
                  <h2 className="mt-2 text-4xl font-black md:text-5xl">
                    {current.title}
                  </h2>
                </div>

                <p className="mt-8 text-lg leading-8 text-zinc-300">
                  {current.description}
                </p>

                <div className="mt-8 grid gap-3 md:grid-cols-2">
  {current.links.map((link) =>
    link.url === "community" ? (
      <button
        key={link.label}
        onClick={() => setScreen("community")}
        className="rounded-3xl border border-blue-400/30 bg-blue-500/10 p-5 text-left transition hover:border-blue-300 hover:bg-blue-500/20"
      >
        <p className="font-bold text-blue-300">{link.label} →</p>
        <p className="mt-1 text-xs text-zinc-400">{link.sub}</p>
      </button>
    ) : (
      <a
        key={link.label}
        href={link.url}
        target="_blank"
        className="rounded-3xl border border-blue-400/30 bg-blue-500/10 p-5 transition hover:border-blue-300 hover:bg-blue-500/20"
      >
        <p className="font-bold text-blue-300">{link.label} ↗</p>
        <p className="mt-1 text-xs text-zinc-400">{link.sub}</p>
      </a>
    )
  )}
</div>

                <div className="mt-10 rounded-3xl border border-white/10 bg-black/30 p-6">
                  <p className="mb-4 text-sm font-bold text-zinc-300">
                    지금 확인해야 할 것
                  </p>

                  <ul className="space-y-3">
                    {current.checklist.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-zinc-400">
                        <span className="h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.9)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>

              <button
                onClick={() =>
                  setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
                }
                disabled={currentStep === steps.length - 1}
                className="hidden h-32 flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-blue-400 hover:text-blue-300 disabled:opacity-20 md:flex"
              >
                <span className="text-3xl">→</span>
                <span className="mt-2 text-sm">다음</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 md:hidden">
              <button
                onClick={() => setCurrentStep((prev) => Math.max(prev - 1, 0))}
                disabled={currentStep === 0}
                className="rounded-2xl border border-white/10 py-4 text-zinc-300 disabled:opacity-20"
              >
                ← 이전
              </button>
              <button
                onClick={() =>
                  setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
                }
                disabled={currentStep === steps.length - 1}
                className="rounded-2xl border border-white/10 py-4 text-zinc-300 disabled:opacity-20"
              >
                다음 →
              </button>
            </div>
          </div>
        </section>
      )}

      {screen === "community" && (
        <section className="relative min-h-screen px-6 py-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.2),transparent_48%)]" />

          <div className="relative z-10 mx-auto max-w-6xl">
            <header className="flex items-center justify-between">
              <button
                onClick={() => setScreen("home")}
                className="text-sm text-zinc-500 hover:text-white"
              >
                ← 메인으로
              </button>
              <p className="koco-glitter text-3xl font-black">KOCO</p>
              <button
                onClick={() => setScreen("profile")}
                className="text-sm text-blue-300 hover:text-blue-200"
              >
                로드맵 시작 →
              </button>
            </header>

            <div className="mt-20 text-center">
              <p className="text-sm tracking-[0.35em] text-blue-300">
                KOCO COMMUNITY
              </p>
              <h1 className="mt-5 text-5xl font-black md:text-7xl">
                혼자 정착하지 않도록.
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
                KOCO 커뮤니티는 중국인 유학생이 한국 생활에서 진짜로 궁금해하는 정보를
                선배 후기, 지역 가이드, 학교별 팁, AI 요약으로 연결하는 체류형 커뮤니티입니다.
              </p>
            </div>

            <div className="mt-14 grid gap-5 md:grid-cols-4">
              {communityCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl transition hover:border-blue-400/60 hover:bg-blue-500/10"
                >
                  <p className="text-xs font-bold text-rose-400">{card.tag}</p>
                  <h3 className="mt-4 text-xl font-black">{card.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-zinc-400">{card.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-12 rounded-[2rem] border border-blue-400/20 bg-blue-500/10 p-8 text-center">
              <h2 className="text-3xl font-black">오늘의 인기 질문</h2>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  "ARC 예약은 언제 해야 하나요?",
                  "안성에서 유학생이 살기 좋은 동네는?",
                  "외국인도 배달앱 본인인증 가능한가요?",
                ].map((q) => (
                  <div key={q} className="rounded-2xl bg-black/30 p-5 text-sm text-zinc-300">
                    {q}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {screen === "about" && (
        <section className="relative min-h-screen px-6 py-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.22),transparent_48%)]" />

          <div className="relative z-10 mx-auto max-w-6xl">
            <header className="flex items-center justify-between">
              <button
                onClick={() => setScreen("home")}
                className="text-sm text-zinc-500 transition hover:text-white"
              >
                ← 메인으로
              </button>

              <p className="koco-glitter text-3xl font-black">KOCO</p>

              <button
                onClick={() => setScreen("profile")}
                className="text-sm text-blue-300 transition hover:text-blue-200"
              >
                로드맵 시작 →
              </button>
            </header>

            <div className="mt-20 text-center">
              <p className="text-sm tracking-[0.35em] text-blue-300">
                ABOUT KOCO
              </p>

              <h1 className="mt-5 text-5xl font-black leading-tight md:text-7xl">
                처음 한국에 오는 순간,
                <br />
                무엇부터 해야 할지 몰랐나요?
              </h1>

              <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-zinc-300">
                KOCO는 중국인 유학생이 한국 도착 전부터 정착 이후까지
                꼭 필요한 절차를 순서대로 안내하는 AI 기반 한국 유학 정착 가이드입니다.
              </p>

              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                <button
                  onClick={() => setScreen("profile")}
                  className="rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-[0_0_35px_rgba(37,99,235,0.65)] transition hover:bg-blue-500"
                >
                  15단계 로드맵 시작하기
                </button>

                <button
                  onClick={() => setScreen("community")}
                  className="rounded-full border border-white/15 px-8 py-4 text-sm font-bold text-zinc-200 transition hover:border-blue-400 hover:text-blue-300"
                >
                  커뮤니티 둘러보기
                </button>
              </div>
            </div>

            <div className="mt-20 grid gap-5 md:grid-cols-4">
              {[
                {
                  title: "입국 준비",
                  desc: "비자, 항공권, 숙소, Q-code까지 한국 입국 전에 필요한 준비를 정리합니다.",
                },
                {
                  title: "한국 생활 시작",
                  desc: "유심 개통, 은행 계좌, 외국인등록증처럼 도착 직후 해야 할 일을 안내합니다.",
                },
                {
                  title: "학교 적응",
                  desc: "학사 시스템, TOPIK, 건강보험, 장학금 정보를 쉽게 확인할 수 있습니다.",
                },
                {
                  title: "생활 & 커뮤니티",
                  desc: "선배 후기, 지역 정보, 맛집, 아르바이트 팁까지 실제 생활 정보를 연결합니다.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur-xl transition hover:border-blue-400/60 hover:bg-blue-500/10"
                >
                  <h3 className="text-xl font-black text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-zinc-400">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-20 rounded-[2rem] border border-blue-400/20 bg-blue-500/10 p-8 md:p-10">
              <p className="text-sm font-bold tracking-[0.25em] text-blue-300">
                WHY KOCO
              </p>

              <h2 className="mt-4 text-3xl font-black md:text-5xl">
                단순한 정보 사이트가 아닙니다.
              </h2>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {[
                  "무엇을 해야 하는지보다, 무엇을 먼저 해야 하는지를 알려줍니다.",
                  "흩어진 공식 사이트와 신청 페이지를 한 흐름 안에서 연결합니다.",
                  "복잡한 후기와 생활 정보를 KOCO AI가 핵심만 요약합니다.",
                  "한국 생활이 처음인 유학생에게 첫 번째 친구가 되는 것을 목표로 합니다.",
                ].map((text) => (
                  <div
                    key={text}
                    className="rounded-3xl border border-white/10 bg-black/30 p-6 text-zinc-300"
                  >
                    {text}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-20">
              <h2 className="text-center text-4xl font-black">
                이렇게 사용하세요
              </h2>

              <div className="mt-8 grid gap-4 md:grid-cols-5">
                {[
                  "기본 정보 입력",
                  "15단계 시작",
                  "공식 사이트 연결",
                  "정착 절차 확인",
                  "커뮤니티 참여",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center backdrop-blur-xl"
                  >
                    <p className="text-sm text-blue-300">0{index + 1}</p>
                    <p className="mt-3 font-bold text-zinc-200">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-20 rounded-[2rem] border border-white/10 bg-white/[0.04] p-10 text-center backdrop-blur-xl">
              <h2 className="text-4xl font-black">
                정착은 끝이 아니라 시작입니다.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-zinc-300">
                학교별 선배 후기, 지역 생활 팁, 유학생 추천 맛집, 아르바이트
                경험까지 KOCO 커뮤니티에서 먼저 한국 생활을 시작한 사람들과 연결되어보세요.
              </p>

              <button
                onClick={() => setScreen("community")}
                className="mt-8 rounded-full bg-blue-600 px-8 py-4 text-sm font-bold text-white shadow-[0_0_35px_rgba(37,99,235,0.55)] transition hover:bg-blue-500"
              >
                KOCO 커뮤니티 입장하기
              </button>
            </div>

            <div className="py-20 text-center">
              <p className="koco-glitter text-4xl font-black">
                Connecting Students to Korea.
              </p>
              <p className="mt-4 text-sm text-zinc-500">
                KOCO는 한국과 당신 사이의 가장 가까운 연결선이 되고자 합니다.
              </p>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}