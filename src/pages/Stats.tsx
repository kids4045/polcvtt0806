import React, { useEffect, useState } from "react";
import { db } from "../firebase/firestore";
import {
  collection,
  getDocs,
  QueryDocumentSnapshot,
  DocumentData,
} from "firebase/firestore";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { mbtiToScamType } from "../data/mbtiToScamType";
import { useSearchParams } from "react-router-dom";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Stats: React.FC = () => {
  const [params] = useSearchParams();
  const key = params.get("key");

  if (key !== "4107") {
    return (
      <div style={{ padding: "40px", textAlign: "center", color: "#ff4d4f" }}>
        <h2>🚫 접근 권한이 없습니다.</h2>
        <p>정상적인 접근 경로로 접속해 주세요.</p>
      </div>
    );
  }

  const [counts, setCounts] = useState<Record<string, number>>({});
  const [total, setTotal] = useState(0);
  const [latest, setLatest] = useState<{
    mbti: string;
    scamType: string;
    timestamp: string;
  } | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      const snapshot = await getDocs(collection(db, "results"));
      const data: Record<string, number> = {};
      let latestDoc: QueryDocumentSnapshot<DocumentData> | null = null;

      snapshot.forEach((doc) => {
        const { mbti, timestamp } = doc.data();
        if (mbti) {
          data[mbti] = (data[mbti] || 0) + 1;
        }

        if (
          !latestDoc ||
          timestamp?.seconds > latestDoc.data()?.timestamp?.seconds
        ) {
          latestDoc = doc;
        }
      });

      setCounts(data);
      setTotal(snapshot.size);

      if (latestDoc) {
        const mbti = latestDoc.data().mbti;
        const scamType = mbtiToScamType[mbti] || "알 수 없음";
        const date = new Date(latestDoc.data().timestamp?.seconds * 1000);
        const formatted = date.toLocaleString("ko-KR");
        setLatest({ mbti, scamType, timestamp: formatted });
      }
    };

    fetchData();
  }, []);

  const labels = Object.keys(counts).sort();
  const values = labels.map((label) => counts[label]);

  const chartData = {
    labels,
    datasets: [
      {
        label: "응답 수",
        data: values,
        backgroundColor: "#4ade80",
        borderRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false as const,
    plugins: {
      legend: { display: false },
      title: {
        display: true,
        text: "MBTI 유형별 응답 수",
        font: { size: 20 },
      },
    },
    scales: {
      y: {
        ticks: {
          precision: 0,
        },
      },
    },
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "clamp(16px, 5vw, 40px)",
        fontFamily: "'Noto Sans KR', sans-serif",
      }}
    >
      <h2
        style={{
          fontSize: "clamp(20px, 5vw, 28px)",
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        📊 실시간 통계
      </h2>

      <div
        style={{
          marginBottom: "40px",
          textAlign: "center",
          fontSize: "clamp(14px, 4vw, 16px)",
          color: "#444",
        }}
      >
        <p>
          <strong>총 응답 수:</strong> {total}명
        </p>
        {latest && (
          <p>
            <strong>최근 응답자:</strong> {latest.mbti} ({latest.scamType}) /{" "}
            {latest.timestamp}
          </p>
        )}
      </div>

      {labels.length === 0 ? (
        <p style={{ textAlign: "center", fontSize: "14px" }}>
          통계 데이터를 불러오는 중입니다...
        </p>
      ) : (
        <div
          style={{
            width: "100%",
            minHeight: "320px",
            overflowX: "auto",
            paddingBottom: "20px",
          }}
        >
          <Bar data={chartData} options={options} />
        </div>
      )}

      <p
        style={{
          marginTop: "50px",
          textAlign: "center",
          color: "#6b7280",
          fontWeight: "bold",
          fontSize: "clamp(12px, 3.5vw, 14px)",
        }}
      >
        이 데이터는 👮‍♀️ 경남 경찰청 👮‍♂️ 캠페인과 함께 수집되었습니다.
      </p>
    </div>
  );
};

export default Stats;
