"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import Recorder from "@/components/Recorder";
import Summary from "@/components/Summary";
import QuestionPlayer from "@/components/QuestionPlayer";

export default function Home() {
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [results, setResults] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.NEXT_PUBLIC_API_URL}/questions`)
      .then(res => setQuestions(res.data.questions))
      .catch(err => toast.error("Failed to load questions"));
  }, []);

  const handleUploadResult = (questionIndex, summary) => {
    setResults(prev => [...prev, { questionIndex, summary }]);
    if (current < questions.length - 1) {
      setCurrent(prev => prev + 1);
    } else {
      toast.success("Interview completed!");
    }
  };

  if (questions.length === 0)
    return <div className="p-10 text-center text-gray-500">Loading questions...</div>;

  if (results.length === questions.length)
    return <Summary questions={questions} results={results} />;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-gray-100">
      <Toaster />
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        AI-Driven Interview System
      </h1>

      <div className="bg-white shadow-xl rounded-xl p-6 w-full max-w-2xl">
        <QuestionPlayer question={questions[current]} />
        <Recorder
          questionIndex={current}
          questionText={questions[current]}
          onComplete={handleUploadResult}
        />
      </div>
    </div>
  );
}
