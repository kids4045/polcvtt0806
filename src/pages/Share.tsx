// src/pages/Share.tsx

import React, { useRef } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { scamTypeProfiles } from "../data/scamTypeProfiles";
import { ScamTypeKey } from "../data/mbtiToScamType";
import html2canvas from "html2canvas";
import { motion } from "framer-motion";
import ThumbnailCaptureCard from "../components/ThumbnailCaptureCard";
import { scamTypeIcons } from "../data/scamTypeIcons";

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

const Share: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const thumbnailRef = useRef<HTMLDivElement>(null);

  const mbti = searchParams.get("mbti") || "";
  const scamType = searchParams.get("scamType") as ScamTypeKey;
  const profile = scamTypeProfiles[scamType];
  const backgroundColor = backgroundColors[scamType] || "#fff";

  if (!mbti || !scamType || !profile) {
    return <p>정보가 부족합니다. 결과 페이지로 다시 이동해 주세요.</p>;
  }

  const handleCaptureThumbnail = () => {
    if (!thumbnailRef.current) return;
    html2canvas(thumbnailRef.current, {
      backgroundColor: "#ffffff",
      useCORS: true,
      scale: 2,
    }).then((canvas) => {
      const link = document.createElement("a");
      link.download = `MBTI_사기유형_썸네일_${mbti}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
      alert("📥 썸네일이 저장되었습니다! 인스타에 업로드해보세요!");
    });
  };

  const buttonStyle = {
    backgroundColor: "#e5e7eb",
    color: "#111827",
    padding: "12px 16px",
    margin: "8px 0",
    border: "none",
    borderRadius: "10px",
    fontSize: "clamp(13px, 3.5vw, 16px)",
    cursor: "pointer",
    width: "100%",
    maxWidth: "280px",
  };

  return (
    <div
      style={{
        backgroundColor,
        minHeight: "100vh",
        padding: "clamp(20px, 5vw, 40px)",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "clamp(18px, 5vw, 24px)", marginBottom: "20px" }}>
        지금 당신이 가진 마음은, 사기에 얼마나 취약할까요?
      </h2>
      <h3 style={{ fontSize: "clamp(16px, 4vw, 22px)", marginBottom: "28px" }}>
        <span style={{ fontSize: "28px" }}>{scamTypeIcons[scamType]}</span>{" "}
        {profile.title.split("–")[0]}
      </h3>

      {/* ✅ 썸네일 카드 */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <motion.div
          ref={thumbnailRef}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <ThumbnailCaptureCard
            mbti={mbti}
            scamType={scamType}
            shareUrl={window.location.href}
          />
        </motion.div>
      </div>

      {/* ✅ 기능 버튼 (카드 하단) */}
      <div style={{ marginTop: "40px" }}>
        <button
          style={{
            ...buttonStyle,
            backgroundColor: "#f9a8d4",
            color: "white",
          }}
          onClick={handleCaptureThumbnail}
        >
          📸 썸네일 이미지 저장
        </button>

        <br />

        <button
          style={{
            ...buttonStyle,
            backgroundColor: "#3b82f6",
            color: "white",
          }}
          onClick={() => navigate("/")}
        >
          🔁 다시하기
        </button>
      </div>

      {/* ✅ 공유 링크 및 관련 페이지 */}
      <div style={{ marginTop: "40px", padding: "0 16px" }}>
        <h4
          style={{ fontSize: "clamp(14px, 4vw, 16px)", marginBottom: "10px" }}
        >
          📎 공유 링크 및 관련 페이지
        </h4>

        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            alert("🔗 링크가 복사되었습니다!");
          }}
          style={buttonStyle}
        >
          🔗 테스트 결과 URL 복사
        </button>

        <a
          href="https://ecrm.police.go.kr/minwon/main"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button style={buttonStyle}>🚨 사이버범죄신고센터</button>
        </a>

        <a
          href="https://www.police.go.kr"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button style={buttonStyle}>🏛 경찰청 홈페이지</button>
        </a>
      </div>

      {/* ✅ 캠페인 문구 */}
      <p
        style={{
          marginTop: "50px",
          textAlign: "center",
          color: "#6b7280",
          fontWeight: "bold",
          fontSize: "clamp(12px, 3.5vw, 14px)",
        }}
      >
        이 캠페인은 👮‍♀️경남 경찰청👮‍♂️과 함께합니다.
      </p>
    </div>
  );
};

export default Share;
