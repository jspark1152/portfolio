import type { SkillGroup } from "./types";

/* ⚠️ 예시입니다. 실제로 실무에서 써 본 것만 남기세요.
   면접에서 질문이 들어오는 지점이라, 이력서보다 좁게 쓰는 편이 안전합니다. */
export const skills: SkillGroup[] = [
  { category: "Language", items: ["Python", "SQL", "TypeScript"] },
  { category: "ML / DL", items: ["PyTorch", "scikit-learn", "XGBoost"] },
  { category: "Data Engineering", items: ["Spark", "Airflow", "dbt", "Kafka"] },
  { category: "MLOps / Infra", items: ["Docker", "Kubernetes", "AWS", "MLflow"] },
];
