import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { mbtiToScamType } from "../data/mbtiToScamType";
import { scamTypeProfiles } from "../data/scamTypeProfiles";
import { motion } from "framer-motion";
import { collection, addDoc, Timestamp } from "firebase/firestore";
import { db } from "../firebase/firestore";
import ResultCaptureCard from "../components/ResultCaptureCard";
import { scamTypeIcons } from "../data/scamTypeIcons";

// ✅ Share.tsx와 통일된 배경색
const backgroundColors = {
  감정공감형: "#fce4ec",
  절차맹신형: "#e0f7fa",
  직진반응형: "#fff3e0",
  실험과잉형: "#f3e5f5",
  신뢰우선형: "#ede7f6",
  회피수동형: "#e8f5e9",
  정보과신형: "#e0f2f1",
  선한낙관형: "#f9fbe7",
} as const;

const Result: React.FC = () => {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const mbti = params.get("mbti") || "";
  const scamType = mbtiToScamType[mbti];
  const profile = scamTypeProfiles[scamType];
  const backgroundColor =
    backgroundColors[scamType as keyof typeof backgroundColors] || "#FFF5E4";

  useEffect(() => {
    if (!mbti || !scamType) return;

    const saveResultToFirestore = async () => {
      try {
        await addDoc(collection(db, "results"), {
          mbti,
          scamType,
          timestamp: Timestamp.now(),
        });
        console.log("✅ Firestore 저장 완료");
      } catch (error) {
        console.error("❌ Firestore 저장 실패:", error);
      }
    };

    saveResultToFirestore();
  }, [mbti, scamType]);

  if (!mbti || !scamType || !profile) {
    return (
      <div style={{ textAlign: "center", padding: "2rem" }}>
        <h2>⚠️ 결과를 불러올 수 없습니다.</h2>
        <button
          onClick={() => navigate("/")}
          style={{
            marginTop: "16px",
            padding: "12px 20px",
            fontSize: "16px",
            backgroundColor: "#FF6B6B",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          홈으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: backgroundColor,
        padding: "clamp(20px, 5vw, 40px)",
        display: "flex",
        justifyContent: "center",
        boxSizing: "border-box",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        style={{
          backgroundColor: "#fff",
          borderRadius: "20px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
          padding: "clamp(24px, 5vw, 40px)",
          maxWidth: "800px",
          width: "100%",
          textAlign: "center",
        }}
      >
        {/* ✅ 공통 카드 컴포넌트 삽입 */}
        <ResultCaptureCard
          mbti={mbti}
          scamType={scamType}
          shapeUrl={`${
            window.location.origin
          }/share?mbti=${mbti}&scamType=${encodeURIComponent(scamType)}`}
        />

        <h2
          style={{
            fontSize: "clamp(18px, 5vw, 24px)",
            marginBottom: "12px",
            color: "#FF6B6B",
          }}
        >
          당신의 범죄 취약 MBTI는 <strong>{mbti}</strong>!
        </h2>

        <h3
          style={{ fontSize: "clamp(16px, 4.5vw, 20px)", marginBottom: "24px" }}
        >
          사기 성향 유형: <strong>{scamType}</strong>
        </h3>

        <h3 style={{ fontSize: "20px", marginBottom: "12px" }}>
          <span style={{ fontSize: "28px", marginRight: "8px" }}>
            {scamTypeIcons[scamType]}
          </span>
          <span style={{ verticalAlign: "middle" }}>
            {profile.title.split("–")[0]}
          </span>
        </h3>

        <p style={{ color: "#444", lineHeight: "1.6", marginBottom: "20px" }}>
          {profile.summary}
        </p>

        <div
          style={{
            textAlign: "center", // 중앙 정렬로 변경
            marginBottom: "20px",
            fontSize: "clamp(14px, 4vw, 16px)",
            lineHeight: "1.6",
          }}
        >
          <h4>🧠 당신의 반응 경향</h4>
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {profile.reactions.map((line, i) => (
              <li key={i} style={{ marginBottom: "8px" }}>
                {line}
              </li>
            ))}
          </ul>

          <h4 style={{ marginTop: "16px" }}>🚨 취약 지점</h4>
          <ul style={{ listStyle: "none", paddingLeft: 0 }}>
            {profile.vulnerabilities.map((line, i) => (
              <li key={i} style={{ marginBottom: "8px" }}>
                {line}
              </li>
            ))}
          </ul>

          <p style={{ marginTop: "16px", fontSize: "16px" }}>
            <strong>📊 위험도:</strong>{" "}
            <span style={{ fontWeight: "bold", color: "#d9534f" }}>
              {profile.riskLevel * 20}%
            </span>
          </p>
        </div>

        <blockquote
          style={{
            background: "#FFF2F2",
            padding: "16px",
            borderRadius: "12px",
            fontStyle: "italic",
            color: "#E74C3C",
            fontWeight: "bold",
          }}
        >
          "{profile.slogan}"
        </blockquote>

        <button
          style={{
            marginTop: "30px",
            padding: "12px 24px",
            fontSize: "clamp(14px, 4vw, 16px)",
            backgroundColor: "#FF6B6B",
            color: "#fff",
            border: "none",
            borderRadius: "30px",
            cursor: "pointer",
            transition: "0.2s",
            width: "100%",
            maxWidth: "280px",
          }}
          onClick={() =>
            navigate(
              `/share?mbti=${mbti}&scamType=${encodeURIComponent(scamType)}`
            )
          }
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = "#e74c3c";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = "#FF6B6B";
          }}
        >
          🔗 결과 공유하러 가기
        </button>
      </motion.div>
    </div>
  );
};

export default Result;
