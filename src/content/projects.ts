import type { Project } from "./types";

/*
 * ⚠️ 아래는 형식을 보여주기 위한 예시 한 건입니다.
 *
 * 데이터/AI 포트폴리오에서 가장 많이 읽히는 부분입니다.
 * "무엇을 썼는가"보다 "무슨 문제를 어떻게 풀었고 얼마나 나아졌는가" 순서로 쓰세요.
 * 3~6건이 적당하고, 그중 3건 정도를 featured: true 로 메인에 노출합니다.
 */
export const projects: Project[] = [
  {
    slug: "example-project",
    title: "TODO: 프로젝트 이름",
    summary: "TODO: 무엇을 만들었고 왜 만들었는지 2~3줄.",
    period: { start: "2024-05", end: "2024-11" },
    role: "TODO: 4인 팀 · 모델링과 서빙 담당",
    stack: ["Python", "PyTorch", "Airflow"],
    metrics: [
      { label: "Recall@20", value: "+12.4%p", note: "기존 CF 대비" },
      { label: "추론 지연", value: "340ms → 90ms" },
    ],
    problem: [
      "TODO: 어떤 상황이었고 무엇이 문제였는지. 비즈니스 맥락과 데이터 규모를 함께.",
    ],
    approach: [
      "TODO: 어떤 선택지가 있었고 왜 이 방법을 골랐는지. 버린 대안도 한 줄 적으면 좋습니다.",
    ],
    result: [
      "TODO: 지표가 얼마나 움직였는지, 실제로 배포되어 무엇이 달라졌는지.",
    ],
    links: [
      // { label: "GitHub", href: "https://github.com/..." },
    ],
    featured: true,
  },
];

/** 메인 페이지 노출용 */
export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
