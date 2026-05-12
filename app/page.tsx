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
      {
        label: "하이코리아(Hi Korea)",
        sub: "외국인 전용 전자정부",
        url: "https://www.hikorea.go.kr/Main.pt",
      },
    ],
    description:
      "한국 유학의 첫 시작은 비자 신청입니다. 입학허가서와 필요 서류를 확인하고, 공식 전자정부 사이트에서 절차를 진행할 수 있도록 안내합니다.",
    checklist: ["표준입학허가서 확인", "여권 및 증명사진 준비", "비자 신청 서류 점검"],
    xiaohongshu: [
      "비자 신청 전 학교에서 받은 표준입학허가서 정보가 여권 정보와 일치하는지 먼저 확인해요.",
      "대사관·영사관별 요구 서류가 조금씩 달라서 신청 전 공식 공지를 다시 보는 학생들이 많아요.",
      "비자 발급 일정이 밀릴 수 있어서 항공권을 너무 빠듯하게 잡지 않는 게 좋아요.",
    ],
  },
  {
    step: 2,
    phase: "입국 전 필수 준비",
    title: "표준입학허가서 확인",
    links: [{ label: "해당 대학 입학처", sub: "대학별 공식 입학 안내", url: "#" }],
    description:
      "대학별 입학처에서 표준입학허가서 발급 여부와 추가 제출 서류를 확인합니다.",
    checklist: ["입학처 공지 확인", "이메일 수신 여부 확인", "원본/사본 필요 여부 확인"],
    xiaohongshu: [
      "표준입학허가서는 비자 신청의 핵심 서류라 이메일 첨부파일을 따로 저장해두는 경우가 많아요.",
      "학교 국제처 메일이 스팸함으로 들어가는 경우가 있어 수시로 확인하는 게 좋아요.",
      "이름 영문 표기가 여권과 다르면 나중에 절차가 지연될 수 있어요.",
    ],
  },
  {
    step: 3,
    phase: "입국 전 필수 준비",
    title: "항공권 및 숙소 예약",
    links: [
      {
        label: "트립닷컴(Trip.com)",
        sub: "항공권·숙소 예약",
        url: "https://kr.trip.com/flights/?allianceid=14887&sid=1621821&ppcid=ckid-_adid-_akid-_adgid-&utm_source=google&utm_medium=cpc&utm_campaign=20263098854&gclsrc=aw.ds&gad_source=1&gad_campaignid=20263095287&gbraid=0AAAAABn2eFKAiRgqwxAyNpWmTNpPPS3J2&gclid=Cj0KCQjw_IXQBhCkARIsADqELbIEVBsmI73pKivL-PJ_YYp_Sh8Os3NGIAeaZRLfwF_iJdaau_PmExQaAn6PEALw_wcB",
      },
    ],
    description:
      "입국 일정에 맞춰 항공권과 초기 숙소를 예약합니다. 중국 유학생에게 익숙한 결제 수단과 예약 흐름을 고려합니다.",
    checklist: ["입국 날짜 확정", "공항 도착 시간 확인", "첫 숙소 주소 저장"],
    xiaohongshu: [
      "밤늦게 도착하면 공항철도나 버스 이용이 어려울 수 있어 도착 시간을 꼭 확인해요.",
      "기숙사 입실 가능 시간보다 먼저 도착하면 하루 숙소가 따로 필요할 수 있어요.",
      "숙소 주소는 중국어가 아니라 한국어 주소로 캡처해두면 택시 이용할 때 편해요.",
    ],
  },
  {
    step: 4,
    phase: "한국 도착 직후 세팅",
    title: "검역 정보 입력(Q-code)",
    links: [
      {
        label: "질병관리청 Q-code",
        sub: "입국 검역 정보 입력",
        url: "https://qcode.kdca.go.kr/qco/index.do",
      },
    ],
    description:
      "입국 시 필요한 검역 정보를 미리 입력해 공항 절차를 빠르게 진행할 수 있도록 돕습니다.",
    checklist: ["여권 정보 입력", "체류지 주소 입력", "QR 코드 저장"],
    xiaohongshu: [
      "공항 와이파이가 불안정할 수 있어서 QR 코드는 미리 캡처해두는 게 좋아요.",
      "체류지 주소를 정확히 입력해야 입국장에서 다시 수정하는 일을 줄일 수 있어요.",
      "여권번호 입력 실수로 현장에서 시간이 걸리는 사례가 있어 제출 전 다시 확인해요.",
    ],
  },
  {
    step: 5,
    phase: "한국 도착 직후 세팅",
    title: "유심(USIM) 개통",
    links: [{ label: "Woori Mobile", sub: "외국인 유심 개통", url: "https://www.woorimobile.kr" }],
    description:
      "한국 생활의 첫 연결은 휴대폰입니다. 외국인 유학생이 사용하기 쉬운 유심 개통 경로를 안내합니다.",
    checklist: ["여권 준비", "체류지 주소 확인", "요금제 비교"],
    xiaohongshu: [
      "한국 번호가 생기기 전에는 배달앱·은행앱 인증이 어려운 경우가 많아요.",
      "공항 유심은 편하지만 학교 주변 매장과 가격 차이가 날 수 있어요.",
      "외국인등록증 발급 전에는 일부 요금제 가입이 제한될 수 있어요.",
    ],
  },
  {
    step: 6,
    phase: "한국 도착 직후 세팅",
    title: "은행 계좌 개설",
    links: [{ label: "하나은행 외국인 전용 서비스", sub: "외국인 금융 서비스", url: "https://www.hanabank.com" }],
    description:
      "생활비 송금, 등록금 납부, 체크카드 사용을 위해 은행 계좌 개설 절차를 안내합니다.",
    checklist: ["여권 준비", "재학 증명 서류 확인", "외국인 전용 창구 확인"],
    xiaohongshu: [
      "한국 계좌가 생기기 전까지 쓸 현금이나 해외결제 가능 카드를 준비하는 학생들이 많아요.",
      "은행 지점마다 외국인 계좌 개설 안내가 달라서 학교 주변 지점을 먼저 확인하는 게 좋아요.",
      "체크카드 발급까지 며칠 걸릴 수 있어 초반 생활비 결제 수단을 따로 준비해요.",
    ],
  },
  {
    step: 7,
    phase: "한국 도착 직후 세팅",
    title: "외국인 등록증(ARC) 방문 예약",
    links: [
      {
        label: "하이코리아 방문예약",
        sub: "외국인 등록 예약",
        url: "https://www.hikorea.go.kr/resv/ResvIntroR.pt",
      },
    ],
    description:
      "한국 장기 체류의 핵심 단계입니다. 예약 없이 방문이 어려울 수 있으므로 반드시 사전 예약을 안내합니다.",
    checklist: ["방문 예약", "증명사진 준비", "체류지 입증 서류 준비"],
    xiaohongshu: [
      "개강 직후에는 하이코리아 예약이 빨리 마감되는 경우가 많아요.",
      "증명사진 규격이 맞지 않아 현장에서 다시 찍는 사례가 있어요.",
      "체류지 입증 서류를 빠뜨리면 재방문해야 할 수 있어요.",
    ],
  },
  {
    step: 8,
    phase: "학교 및 생활 적응",
    title: "학사 시스템 로그인",
    links: [{ label: "대학 포털", sub: "학교별 통합정보시스템", url: "#" }],
    description:
      "수강신청, 등록금, 성적 확인을 위해 학교 통합정보시스템에 접속합니다.",
    checklist: ["학번 확인", "초기 비밀번호 설정", "수강신청 일정 확인"],
    xiaohongshu: [
      "학번과 초기 비밀번호 안내가 학교 메일로 오는 경우가 많아 메일을 자주 확인해요.",
      "수강신청 시간에는 접속이 몰려서 미리 로그인 테스트를 해두는 게 좋아요.",
      "중국어 안내가 없는 학교도 있어서 국제처 공지를 같이 확인하는 학생들이 많아요.",
    ],
  },
  {
    step: 9,
    phase: "학교 및 생활 적응",
    title: "한국어 능력 시험(TOPIK) 신청",
    links: [{ label: "TOPIK 공식 홈페이지", sub: "한국어능력시험 접수", url: "https://www.topik.go.kr/TWMAIN/TWMAIN0010.do" }],
    description:
      "장학금, 졸업요건, 취업 준비에 필요한 TOPIK 시험 정보를 확인합니다.",
    checklist: ["시험 일정 확인", "접수 기간 확인", "응시료 결제"],
    xiaohongshu: [
      "TOPIK 접수는 경쟁이 있어 접수 시작 시간을 미리 확인하는 게 좋아요.",
      "학교 장학금이나 졸업요건에 TOPIK 등급이 필요한 경우가 있어요.",
      "시험장 위치가 멀 수 있어서 교통편을 미리 확인하는 학생들이 많아요.",
    ],
  },
  {
    step: 10,
    phase: "학교 및 생활 적응",
    title: "건강보험료 납부 확인",
    links: [{ label: "국민건강보험공단", sub: "외국인 건강보험 확인", url: "https://www.nhis.or.kr/nhis/index.do" }],
    description:
      "외국인 유학생의 건강보험 가입 및 납부 상태를 확인합니다.",
    checklist: ["가입 여부 확인", "납부 금액 확인", "자동이체 여부 확인"],
    xiaohongshu: [
      "건강보험 고지서를 처음 받으면 금액과 납부 방법이 헷갈릴 수 있어요.",
      "주소 등록 상태에 따라 우편물이 제대로 도착하지 않는 경우가 있어요.",
      "자동이체를 설정해두면 납부일을 놓치는 일을 줄일 수 있어요.",
    ],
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
    xiaohongshu: [
      "장학금은 학교 장학금과 정부 장학금 조건이 다르기 때문에 따로 확인해요.",
      "성적 기준뿐 아니라 TOPIK, 체류자격, 제출기한이 중요한 경우가 많아요.",
      "서류 번역이나 공증이 필요한 경우 시간이 걸릴 수 있어 미리 준비해요.",
    ],
  },
  {
    step: 12,
    phase: "심화 정착 및 커뮤니티",
    title: "배달 및 쇼핑앱 본인인증",
    links: [{ label: "생활 인증 가이드", sub: "배달·쇼핑앱 인증", url: "#" }],
    description:
      "한국 생활에서 자주 쓰는 배달·쇼핑앱 이용을 위한 본인인증 절차를 안내합니다.",
    checklist: ["휴대폰 본인인증", "주소 등록", "결제수단 연결"],
    xiaohongshu: [
      "한국 번호와 외국인등록증 정보가 맞아야 본인인증이 되는 경우가 많아요.",
      "배달앱은 주소 입력이 중요해서 한국어 주소를 정확히 저장해두면 편해요.",
      "일부 앱은 외국인 인증이 늦게 되는 경우가 있어 여러 앱을 비교해요.",
    ],
  },
  {
    step: 13,
    phase: "심화 정착 및 커뮤니티",
    title: "주거지 확정 및 전입신고",
    links: [{ label: "정부24 전입신고", sub: "주소 이전 신고", url: "https://plus.gov.kr" }],
    description:
      "보증금 보호와 안정적인 거주를 위해 전입신고 절차를 확인합니다.",
    checklist: ["계약서 확인", "주소지 등록", "전입신고 완료"],
    xiaohongshu: [
      "월세 계약 전 보증금, 관리비, 공과금 포함 여부를 꼭 확인해요.",
      "전입신고가 필요한 상황인지 학교나 주민센터에 확인하는 학생들이 많아요.",
      "계약서는 사진으로 저장하고 원본도 따로 보관하는 게 좋아요.",
    ],
  },
  {
    step: 14,
    phase: "심화 정착 및 커뮤니티",
    title: "아르바이트 허가 신청",
    links: [{ label: "하이코리아 시간제 취업 허가", sub: "유학생 아르바이트 허가", url: "https://www.hikorea.go.kr/Main.pt" }],
    description:
      "유학생이 합법적으로 아르바이트를 하기 위한 시간제 취업 허가 절차를 안내합니다.",
    checklist: ["근로 장소 확인", "학교 승인 여부 확인", "허가 신청"],
    xiaohongshu: [
      "허가 없이 아르바이트하면 체류자격에 문제가 생길 수 있어요.",
      "학교 승인과 근무처 정보가 필요할 수 있어 일하기 전 먼저 확인해요.",
      "근무 가능 시간 제한이 있어 학기 중과 방학 중 기준을 구분해야 해요.",
    ],
  },
  {
    step: 15,
    phase: "심화 정착 및 커뮤니티",
    title: "AI가 찾아주는 선배 후기",
    links: [{ label: "KOCO 커뮤니티", sub: "선배 후기·지역 정보", url: "community" }],
    description:
      "실제 유학생들의 후기를 기반으로 나에게 맞는 정착 팁과 지역 정보를 확인합니다.",
    checklist: ["지역 선택", "학교 선택", "선배 후기 확인"],
    xiaohongshu: [
      "학교별로 생활비, 교통, 기숙사 분위기가 달라 선배 후기가 큰 도움이 돼요.",
      "지역 맛집, 병원, 미용실, 중고거래 정보는 커뮤니티에서 많이 찾는 편이에요.",
      "처음 한 달은 비슷한 상황의 유학생 후기만 모아봐도 시행착오를 줄일 수 있어요.",
    ],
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
  const [gender, setGender] = useState("");
  const [school, setSchool] = useState("");
  const [birth, setBirth] = useState({ year: "", month: "", day: "" });
  const [language, setLanguage] = useState<"KR" | "CN" | "EN">("KR");
  const [openPackingModal, setOpenPackingModal] = useState(false);
  const [openMoneyModal, setOpenMoneyModal] = useState(false);

  const current = steps[currentStep];
  const settlementRate = Math.round(((currentStep + 1) / steps.length) * 100);

  const isProfileComplete =
    name.trim() !== "" &&
    gender !== "" &&
    school.trim() !== "" &&
    birth.year !== "" &&
    birth.month !== "" &&
    birth.day !== "";

  return (
    <main className="min-h-screen overflow-hidden bg-black text-white">
      <div className="fixed right-4 top-4 z-50 flex rounded-full border border-white/10 bg-black/60 p-1 text-[11px] font-bold text-zinc-400 backdrop-blur-xl sm:right-6 sm:top-6 sm:text-xs">
        {(["KR", "CN", "EN"] as const).map((lang) => (
          <button
            key={lang}
            onClick={() => setLanguage(lang)}
            className={`rounded-full px-2.5 py-1.5 transition sm:px-3 sm:py-2 ${
              language === lang
                ? "bg-blue-600 text-white shadow-[0_0_18px_rgba(37,99,235,0.55)]"
                : "hover:text-blue-300"
            }`}
          >
            {lang}
          </button>
        ))}
      </div>

      {openPackingModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-6 backdrop-blur-md">
          <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-blue-400/20 bg-zinc-950 p-7 shadow-[0_0_80px_rgba(37,99,235,0.25)]">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm font-bold tracking-[0.25em] text-blue-300">
                  CHINA STUDENT CHECKLIST
                </p>
                <h2 className="mt-3 text-3xl font-black">잠깐! 이건 챙겨봤어?</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  중국 유학생이 한국 입국 직후 가장 자주 겪는 불편을 줄이기 위한 필수 준비물입니다.
                </p>
              </div>
              <button
                onClick={() => setOpenPackingModal(false)}
                className="rounded-full border border-white/10 px-3 py-1 text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-8 grid gap-4">
              {[
                {
                  title: "📄 서류 & 신분 확인",
                  items: ["여권 원본", "비자 관련 서류", "표준입학허가서", "기숙사·숙소 주소 캡처"],
                },
                {
                  title: "💳 결제 & 초반 생활비",
                  items: ["한국 계좌 개설 전 사용할 현금", "해외결제 가능 카드", "위챗페이·알리페이 외 대체 결제수단", "공항에서 숙소까지 교통비"],
                },
                {
                  title: "🔌 전자기기 & 충전",
                  items: [
                    "한국 콘센트는 주로 C/F 타입을 사용하므로 중국 충전기 플러그 형태 확인",
                    "노트북·휴대폰 충전기가 220V를 지원하는지 확인",
                    "고데기·드라이기·전기밥솥은 전압과 플러그 규격을 따로 확인",
                    "기숙사 콘센트가 부족할 수 있어 멀티탭 또는 변환 플러그 준비",
                    "공항 도착 직후 사용할 보조배터리 충전",
                  ],
                },
                {
                  title: "📱 모바일 & 인증",
                  items: ["한국 유심 사용 가능 여부 확인", "중국 번호로 받을 인증 문자 정리", "학교·숙소 주소를 한국어로 저장", "지도앱과 번역앱 미리 설치"],
                },
              ].map((section) => (
                <div key={section.title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                  <h3 className="font-bold text-blue-200">{section.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm leading-6 text-zinc-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {openMoneyModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 px-6 backdrop-blur-md">
          <div className="w-full max-w-xl rounded-[2rem] border border-blue-400/20 bg-zinc-950 p-7 shadow-[0_0_80px_rgba(37,99,235,0.25)]">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm font-bold tracking-[0.25em] text-blue-300">
                  PAYMENT GUIDE
                </p>
                <h2 className="mt-3 text-3xl font-black">중국 카드·송금 가이드</h2>
                <p className="mt-3 text-sm leading-6 text-zinc-400">
                  한국 계좌 개설 전 며칠 동안 생길 수 있는 결제 공백을 미리 줄여보세요.
                </p>
              </div>
              <button
                onClick={() => setOpenMoneyModal(false)}
                className="rounded-full border border-white/10 px-3 py-1 text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.04] p-6">
              <ul className="space-y-4 text-sm leading-6 text-zinc-300">
                {[
                  "한국 계좌 개설 전까지 사용할 현금이나 해외결제 가능 카드를 준비하세요.",
                  "위챗페이·알리페이는 한국 모든 매장에서 사용 가능한 것은 아닙니다.",
                  "UnionPay 또는 해외결제 가능 카드가 실제 한국 오프라인 매장에서 되는지 확인하세요.",
                  "등록금, 보증금, 생활비 송금은 수수료와 처리시간을 미리 확인하는 게 좋습니다.",
                  "계좌 개설 후 체크카드 발급까지 며칠 걸릴 수 있어 초반 결제수단을 따로 준비하세요.",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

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

              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="w-full rounded-2xl border border-white/10 bg-black/40 px-5 py-4 text-white outline-none transition focus:border-blue-400"
              >
                <option value="">성별 선택</option>
                <option value="male">남성</option>
                <option value="female">여성</option>
                <option value="none">기타 / 선택 안 함</option>
              </select>

              <input
                value={school}
                onChange={(e) => setSchool(e.target.value)}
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
                    <option value="">년</option>
                    {years.map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>

                  <select
                    value={birth.month}
                    onChange={(e) => setBirth({ ...birth, month: e.target.value })}
                    className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-white outline-none focus:border-blue-400"
                  >
                    <option value="">월</option>
                    {months.map((month) => (
                      <option key={month} value={month}>{month}</option>
                    ))}
                  </select>

                  <select
                    value={birth.day}
                    onChange={(e) => setBirth({ ...birth, day: e.target.value })}
                    className="rounded-2xl border border-white/10 bg-black/40 px-4 py-4 text-white outline-none focus:border-blue-400"
                  >
                    <option value="">일</option>
                    {days.map((day) => (
                      <option key={day} value={day}>{day}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <button
              disabled={!isProfileComplete}
              onClick={() => isProfileComplete && setScreen("roadmap")}
              className={`mt-8 w-full rounded-2xl py-4 font-bold text-white transition ${
                isProfileComplete
                  ? "bg-blue-600 shadow-[0_0_35px_rgba(37,99,235,0.5)] hover:bg-blue-500"
                  : "cursor-not-allowed bg-zinc-700/60 text-zinc-400"
              }`}
            >
              나의 로드맵 생성하기
            </button>

            {!isProfileComplete && (
              <p className="mt-4 text-center text-xs text-zinc-500">
                모든 정보를 입력하면 로드맵을 생성할 수 있어요.
              </p>
            )}
          </div>
        </section>
      )}

      {screen === "roadmap" && (
        <section className="relative min-h-screen px-6 py-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.14),transparent_50%)]" />

          <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col">
            <header className="grid gap-4 text-center md:grid-cols-3 md:items-center md:text-left">
              <button
                onClick={() => setScreen("home")}
                className="justify-self-center text-sm text-zinc-500 transition hover:text-white md:justify-self-start"
              >
                ← 처음으로
              </button>

              <div className="text-center">
                <p className="koco-glitter text-2xl font-black tracking-tight">KOCO</p>
                <p className="mt-1 text-xs text-rose-400">你的韩国留学全能秘书</p>
              </div>

              <p className="justify-self-center text-center text-sm text-zinc-400 md:justify-self-end md:text-right">
                {name ? `${name}님 반갑습니다` : "반갑습니다"}
                <br />
                <span className="text-zinc-500">{current.step} / 15</span>
              </p>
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

                {(current.step === 1 || current.step === 6) && (
                  <div className="mt-6 grid gap-3 md:grid-cols-2">
                    {current.step === 1 && (
                      <button
                        onClick={() => setOpenPackingModal(true)}
                        className="rounded-3xl border border-rose-400/30 bg-rose-500/10 p-5 text-left transition hover:border-rose-300 hover:bg-rose-500/20"
                      >
                        <p className="font-bold text-rose-300">잠깐! 이건 챙겨봤어? →</p>
                        <p className="mt-1 text-xs text-zinc-400">중국 유학생 필수 준비물</p>
                      </button>
                    )}

                    {current.step === 6 && (
                      <button
                        onClick={() => setOpenMoneyModal(true)}
                        className="rounded-3xl border border-rose-400/30 bg-rose-500/10 p-5 text-left transition hover:border-rose-300 hover:bg-rose-500/20"
                      >
                        <p className="font-bold text-rose-300">중국 카드·송금 가이드 →</p>
                        <p className="mt-1 text-xs text-zinc-400">입국 직후 결제 공백 줄이기</p>
                      </button>
                    )}
                  </div>
                )}

                <div className="mt-6 rounded-3xl border border-rose-400/20 bg-rose-500/10 p-6">
                  <p className="text-sm font-bold tracking-[0.2em] text-rose-300">
                    小红书 AI 요약
                  </p>
                  <p className="mt-2 text-xs text-zinc-500">
                    중국 유학생 실제 후기 기반 핵심 팁
                  </p>

                  <ul className="mt-5 space-y-3">
                    {current.xiaohongshu.map((tip) => (
                      <li key={tip} className="flex gap-3 text-sm leading-6 text-zinc-300">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-300" />
                        {tip}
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