"use client";
import { useSpeechRecognition } from "@/hooks/useSpeechRecognition";
import { VoiceState } from "@/types";

interface Props {
  onTranscript: (text: string) => void;
  isProcessing: boolean;
}

export default function VoiceRecorder({ onTranscript, isProcessing }: Props) {
  const { transcript, voiceState, startRecording, stopRecording, transcriptRef } =
    useSpeechRecognition();

  const handleMicClick = () => {
    if (voiceState === "recording") {
      stopRecording();
      if (transcriptRef.current) onTranscript(transcriptRef.current);
    } else {
      startRecording();
    }
  };

  const getMicStyle = () => {
    if (voiceState === "recording")
      return "bg-red-500 hover:bg-red-600 scale-110 animate-pulse";
    if (isProcessing)
      return "bg-yellow-500 hover:bg-yellow-600 cursor-not-allowed";
    return "bg-blue-600 hover:bg-blue-700";
  };

  const getMicLabel = () => {
    if (voiceState === "recording") return "🔴 Stop Recording";
    if (isProcessing) return "⏳ Processing...";
    return "🎤 Ask a Question";
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={handleMicClick}
        disabled={isProcessing}
        className={`${getMicStyle()} text-white font-semibold px-8 py-4 rounded-full text-lg shadow-lg transition-all duration-200`}
      >
        {getMicLabel()}
      </button>

      {voiceState === "recording" && (
        <p className="text-red-400 text-sm animate-pulse">
          🎙️ Listening... speak now
        </p>
      )}
    </div>
  );
}