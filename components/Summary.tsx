// components/Summary.tsx -- dont remove this comment
"use client";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import { Bar } from "react-chartjs-2";

// ✅ Explicitly register scales & elements
ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend, Title);

interface SummaryProps {
  questions: string[];
  results: { questionIndex: number; summary: Record<string, number> }[];
}

export default function Summary({ questions, results }: SummaryProps) {
  const overall = { Angry: 0, Happy: 0, Neutral: 0, Sad: 0, Surprise: 0 };

  results.forEach((r) => {
    for (const emo in r.summary) {
      overall[emo as keyof typeof overall] += r.summary[emo];
    }
  });

  for (const emo in overall) {
    overall[emo as keyof typeof overall] = +(
      overall[emo as keyof typeof overall] / results.length
    ).toFixed(2);
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8">Interview Summary</h1>

      {/* --- Overall chart --- */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">
          Overall Emotion Distribution
        </h2>
        <Bar
          data={{
            labels: Object.keys(overall),
            datasets: [
              {
                label: "Emotion %",
                data: Object.values(overall),
                backgroundColor: "rgba(54, 162, 235, 0.6)",
                borderColor: "rgba(54, 162, 235, 1)",
                borderWidth: 1,
              },
            ],
          }}
          options={{
            responsive: true,
            plugins: { legend: { position: "top" } },
            scales: { y: { beginAtZero: true } },
          }}
        />
      </div>

      {/* --- Per-question chart --- */}
      {results.map((res, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h3 className="font-semibold mb-2">
            Q{idx + 1}: {questions[res.questionIndex]}
          </h3>
          <Bar
            data={{
              labels: Object.keys(res.summary),
              datasets: [
                {
                  label: "Emotion %",
                  data: Object.values(res.summary),
                  backgroundColor: "rgba(255, 159, 64, 0.6)",
                  borderColor: "rgba(255, 159, 64, 1)",
                  borderWidth: 1,
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: { legend: { position: "top" } },
              scales: { y: { beginAtZero: true } },
            }}
          />
        </div>
      ))}
    </div>
  );
}
