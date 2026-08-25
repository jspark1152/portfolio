import type { Profile } from "./types";

/* ⚠️ 아래 값은 전부 예시입니다. 실제 정보로 바꿔주세요. */
export const profile: Profile = {
  name: "박진석",
  nameEn: "Jinseok Park",
  role: "데이터 · AI 엔지니어",
  // 한 문장으로 "무엇을 하는 사람인가". 기술 나열보다 문제/도메인이 좋습니다.
  tagline: "대규모 로그 파이프라인과 추천 모델을 함께 다루는 엔지니어입니다.",
  summary: [
    "TODO: 어떤 문제를 주로 다뤄왔는지 2~3문장.",
    "TODO: 일할 때 무엇을 중요하게 보는지, 앞으로 어떤 일을 하고 싶은지.",
  ],
  location: "서울, 대한민국",
  email: "jspark1152@gmail.com",
  // public/resume.pdf 에 파일을 두면 아래 주석을 해제하세요.
  // resumeUrl: "/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/jspark1152" },
    // { label: "LinkedIn", href: "https://www.linkedin.com/in/..." },
  ],
  // Vercel 배포 후 실제 도메인으로 교체 (OG 이미지·사이트맵 기준값)
  siteUrl: "https://example.vercel.app",
};
