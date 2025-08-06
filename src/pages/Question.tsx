// src/pages/Question.tsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questions } from "../data/questions";
import { calculateMBTI, MBTIImpact } from "../utils/calculateMBTI";
import { motion, AnimatePresence } from "framer-motion";

const Question: React.FC = () => {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<MBTIImpact[]>([]);
  const [isEnding, setIsEnding] = useState(false);
  const navigate = useNavigate();

  const handleClick = (impact: MBTIImpact) => {
    const updated = [...answers, impact];
    setAnswers(updated);

    if (current + 1 < questions.length) {
      setCurrent((prev) => prev + 1);
    } else {
      setIsEnding(true);
      setTimeout(() => {
        const mbti = calculateMBTI(updated);
        navigate(`/result?mbti=${mbti}`);
      }, 500);
    }
  };

  const q = questions[current];

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        textAlign: "center",
        flexDirection: "column",
      }}
    >
      <AnimatePresence mode="wait">
        {!isEnding && (
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            style={{
              width: "100%",
              maxWidth: "700px",
            }}
          >
            {/* ✅ 진행률 바 */}
            <div
              style={{
                height: "8px",
                width: "100%",
                backgroundColor: "#eee",
                borderRadius: "4px",
                overflow: "hidden",
                marginBottom: "16px",
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: "100%",
                  backgroundColor: "#FF6B6B",
                  transition: "width 0.3s ease",
                }}
              />
            </div>

            {/* 진행 상태 */}
            <div
              style={{ marginBottom: "24px", fontSize: "16px", color: "#555" }}
            >
              <strong>
                {current + 1} / {questions.length} 문항
              </strong>
            </div>

            {/* 질문 텍스트 */}
            <div
              style={{
                fontSize: "clamp(20px, 5vw, 24px)",
                fontWeight: "600",
                color: "#333",
                marginBottom: "36px",
                lineHeight: "1.6",
                padding: "0 16px",
              }}
            >
              🤔 {q.situation}
            </div>

            {/* 선택지 버튼 */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                width: "100%",
                maxWidth: "500px",
                margin: "0 auto",
                padding: "0 16px",
              }}
            >
              {q.choices.map((choice, idx) => (
                <button
                  key={idx}
                  onClick={() => handleClick(choice.mbtiImpact)}
                  style={{
                    padding: "14px 20px",
                    fontSize: "clamp(14px, 4vw, 16px)",
                    backgroundColor: "#ffffff",
                    border: "2px solid #FF6B6B",
                    color: "#FF6B6B",
                    borderRadius: "12px",
                    cursor: "pointer",
                    transition: "all 0.2s ease-in-out",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = "#FF6B6B";
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = "#fff";
                    e.currentTarget.style.color = "#FF6B6B";
                  }}
                >
                  {choice.text}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Question;
