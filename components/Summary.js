"use client";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS } from "chart.js/auto";

export default function Summary({ questions, results }) {
  const overall = { Angry: 0, Happy: 0, Neutral: 0, Sad: 0, Surprise: 0 };
  results.forEach(r => {
    for (const emo in r.summary) {
      overall[emo] += r.summary[emo];
    }
  });
  for (const emo in overall) {
    overall[emo] = +(overall[emo] / results.length).toFixed(2);
  }

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8">Interview Summary</h1>

      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">Overall Emotion Distribution</h2>
        <Bar
          data={{
            labels: Object.keys(overall),
            datasets: [{ label: "Emotion %", data: Object.values(overall) }],
          }}
        />
      </div>

      {results.map((res, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow-md p-6 mb-6">
          <h3 className="font-semibold mb-2">Q{idx + 1}: {questions[res.questionIndex]}</h3>
          <Bar
            data={{
              labels: Object.keys(res.summary),
              datasets: [{ label: "Emotion %", data: Object.values(res.summary) }],
            }}
          />
        </div>
      ))}
    </div>
  );
}
