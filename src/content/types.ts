/**
 * 포트폴리오 콘텐츠 스키마.
 * 화면 구현은 이 타입에만 의존한다. 내용 수정은 같은 폴더의 데이터 파일에서만 한다.
 */

export interface Social {
  /** 화면에 보이는 이름 (GitHub, LinkedIn ...) */
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  /** 영문 표기 — 메타데이터/OG 에 쓰인다 */
  nameEn: string;
  /** 직함 한 줄 (예: "데이터 엔지니어") */
  role: string;
  /** 히어로 문구. 무엇을 하는 사람인지 한 문장으로. */
  tagline: string;
  /** About 섹션 본문. 배열 항목 하나가 문단 하나. */
  summary: string[];
  location: string;
  email: string;
  /** public/ 아래 PDF 경로 또는 외부 URL. 없으면 버튼이 숨겨진다. */
  resumeUrl?: string;
  socials: Social[];
  /** 배포 도메인. OG/사이트맵의 절대경로 기준값. */
  siteUrl: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Period {
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, 생략하면 "재직 중" 으로 표시된다 */
  end?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: Period;
  /** 팀/조직이 무엇을 하는 곳인지 한 줄 */
  description?: string;
  /**
   * 성과 목록. 데이터/AI 직군은 "무엇을 얼마나 개선했는가" 가 핵심이므로
   * 가능하면 수치를 포함한다. (예: "추론 지연 340ms → 90ms")
   */
  highlights: string[];
  stack: string[];
  url?: string;
}

export interface Metric {
  /** 지표 이름 (예: "Recall@20") */
  label: string;
  /** 값 (예: "+12.4%p") */
  value: string;
  /** 비교 기준 등 부연 (예: "기존 CF 대비") */
  note?: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  /** URL 경로에 쓰인다: /projects/<slug> — 영문 소문자와 하이픈만 */
  slug: string;
  title: string;
  /** 카드에 노출되는 2~3줄 요약 */
  summary: string;
  period: Period;
  /** 개인/팀 여부와 담당 범위 (예: "3인 팀 · 모델링 및 서빙 담당") */
  role: string;
  stack: string[];
  /** 카드와 상세 상단에 강조되는 핵심 지표. 2~4개가 적당하다. */
  metrics: Metric[];
  /** 상세 페이지 본문 — 각 배열 항목이 문단 하나 */
  problem: string[];
  approach: string[];
  result: string[];
  links: ProjectLink[];
  /** true 인 항목이 메인 페이지에 노출된다 */
  featured: boolean;
}

export type WritingKind = "paper" | "talk" | "post";

export interface Writing {
  title: string;
  /** 게재처/발표처 (학회명, 블로그명 등) */
  venue: string;
  /** YYYY-MM */
  date: string;
  href?: string;
  kind: WritingKind;
}

export interface Education {
  school: string;
  degree: string;
  period: Period;
  note?: string;
}
