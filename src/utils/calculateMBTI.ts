// src/utils/calculateMBTI.ts

export type MBTIImpact = {
  E: number;
  I: number;
  S: number;
  N: number;
  T: number;
  F: number;
  J: number;
  P: number;
};

export function calculateMBTI(selectedImpacts: MBTIImpact[]): string {
  const totals: MBTIImpact = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  // 점수 누적
  for (const impact of selectedImpacts) {
    for (const key in impact) {
      const k = key as keyof MBTIImpact;
      totals[k] += impact[k] || 0;
    }
  }

  // MBTI 결정
  const mbti =
    (totals.E >= totals.I ? "E" : "I") +
    (totals.S >= totals.N ? "S" : "N") +
    (totals.T >= totals.F ? "T" : "F") +
    (totals.J >= totals.P ? "J" : "P");

  return mbti;
}
