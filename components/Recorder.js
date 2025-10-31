"use client";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

export default function Recorder({ questionIndex, questionText, onComplete }) {
  const videoRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const [isRecording, setIsRecording] = useState(false);
  const [chunks, setChunks] = useState([]);

  useEffect(() => {
    async function setupCamera() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
        videoRef.current.srcObject = stream;
      } catch {
        toast.error("Camera/mic access denied");
      }
    }
    setupCamera();
  }, []);

  const startRecording = () => {
    const stream = videoRef.current.srcObject;
    const recorder = new MediaRecorder(stream);
    setChunks([]);
    recorder.ondataavailable = e => setChunks(prev => [...prev, e.data]);
    recorder.onstop = async () => {
      const blob = new Blob(chunks, { type: "video/mp4" });
      const file = new File([blob], `q${questionIndex}.mp4`, { type: "video/mp4" });

      const formData = new FormData();
      formData.append("file", file);
      formData.append("question_index", questionIndex);

      toast.loading("Uploading & analyzing...", { id: "upload" });
      try {
        const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/upload_video/`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        toast.success("Analysis complete!", { id: "upload" });
        onComplete(questionIndex, res.data.summary);
      } catch {
        toast.error("Upload failed", { id: "upload" });
      }
    };

    mediaRecorderRef.current = recorder;
    recorder.start();
    setIsRecording(true);
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  return (
    <div className="flex flex-col items-center">
      <video ref={videoRef} autoPlay playsInline muted className="w-80 h-60 rounded-lg border mb-4" />
      {!isRecording ? (
        <button
          onClick={startRecording}
          className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
        >
          🎙 Start Recording
        </button>
      ) : (
        <button
          onClick={stopRecording}
          className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
        >
          ⏹ Stop Recording
        </button>
      )}
    </div>
  );
}
