// src/components/ResultThumbnailCard.tsx
import React from "react";
import { QRCodeCanvas } from "qrcode.react";
import { ScamTypeKey } from "../data/mbtiToScamType";
import { scamTypeProfiles } from "../data/scamTypeProfiles";
import { scamTypeRecommendations } from "../data/scamTypeRecommendations";

const backgroundColors: Record<ScamTypeKey, string> = {
  감정공감형: "#fce4ec",
  절차맹신형: "#e0f7fa",
  직진반응형: "#fff3e0",
  실험과잉형: "#f3e5f5",
  신뢰우선형: "#ede7f6",
  회피수동형: "#e8f5e9",
  정보과신형: "#e0f2f1",
  선한낙관형: "#f9fbe7",
};

const scamTypeIcons: Record<ScamTypeKey, string> = {
  감정공감형: "💓",
  절차맹신형: "📋",
  직진반응형: "🏃",
  실험과잉형: "🧪",
  신뢰우선형: "🤝",
  회피수동형: "🙈",
  정보과신형: "🔍",
  선한낙관형: "🌞",
};

interface Props {
  mbti: string;
  scamType: ScamTypeKey;
  shareUrl: string;
}

const ResultThumbnailCard: React.FC<Props> = ({ mbti, scamType, shareUrl }) => {
  const profile = scamTypeProfiles[scamType];
  const background = backgroundColors[scamType];
  const icon = scamTypeIcons[scamType];

  return (
    <div
      style={{
        width: "360px",
        height: "640px",
        backgroundColor: background,
        borderRadius: "24px",
        padding: "28px 20px",
        boxSizing: "border-box",
        fontFamily: "'Pretendard', sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
        textAlign: "center",
      }}
    >
      {/* 🔸 문구 1 */}
      <div style={{ fontSize: "18px", color: "#111", fontWeight: "bold" }}>
        ✏️ 이런 생각을 가져보는 건 어때요?
      </div>
      {/* 🔸 여기! 유형별 추천 문장 삽입 */}
      <p
        style={{
          fontSize: "14px",
          color: "#333",
          fontStyle: "italic",
          marginTop: "8px",
          marginBottom: "20px",
        }}
      >
        {scamTypeRecommendations[scamType]}
      </p>

      {/* 🔸 중심 정보 */}
      <div>
        {/* ✅ MBTI만 출력 */}
        <h2 style={{ fontSize: "22px", marginBottom: "4px" }}>🧠 {mbti}</h2>

        {/* ✅ 유형 전체 타이틀 */}
        <h3 style={{ fontSize: "18px", color: "#333" }}>{profile.title}</h3>

        {/* ✅ 슬로건 */}
        <p
          style={{
            fontStyle: "italic",
            fontWeight: 500,
            fontSize: "15px",
            color: "#555",
            marginTop: "12px",
          }}
        >
          “{profile.slogan}”
        </p>
      </div>

      {/* 🔸 위험도 + QR + 해시태그 */}
      <div>
        <p
          style={{
            fontSize: "15px",
            marginBottom: "24px",
            color: "#444",
            fontWeight: 500,
            fontFamily: "'Pretendard', 'Noto Sans KR', sans-serif",
            letterSpacing: "0.3px",
          }}
        >
          📊 위험도:{" "}
          <span
            style={{
              fontSize: "17px",
              color: "#d9534f",
              fontWeight: 600,
            }}
          >
            {profile.riskLevel * 20}%
          </span>
        </p>

        <QRCodeCanvas value={shareUrl} size={80} />
        <p style={{ fontSize: "12px", color: "#666", marginTop: "8px" }}>
          결과 공유용 QR
        </p>
        <div
          style={{
            marginTop: "12px",
            fontSize: "12px",
            color: "#555",
          }}
        >
          #사기예방 #MBTI테스트 #{scamType.replace(/\s/g, "")} #경찰청
        </div>
      </div>
    </div>
  );
};

export default ResultThumbnailCard;
