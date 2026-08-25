import type { Experience } from "./types";

/* ⚠️ 예시입니다. 최신 경력이 위로 오도록 정렬해 주세요. */
export const experiences: Experience[] = [
  {
    company: "TODO: 회사명",
    role: "TODO: 직함",
    period: { start: "2023-03" }, // end 를 생략하면 "재직 중"
    description: "TODO: 어떤 조직인지 한 줄",
    highlights: [
      // 수치가 들어가면 설득력이 확 올라갑니다.
      "TODO: 배치 파이프라인 재설계로 일일 처리 시간 6h → 40m 단축",
      "TODO: 담당한 모델/시스템과 그 결과",
    ],
    stack: ["Python", "Airflow", "Spark"],
  },
];
