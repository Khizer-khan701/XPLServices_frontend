"use client";
import { useState } from "react";
import VoiceRecorder from "@/components/VoiceRecorder";
import ModelResponse from "@/components/ModelResponse";
import { askQuestion } from "@/lib/api";
import { ModelState, QueryResponse } from "@/types";

const initialState: ModelState = {
  response: null,
  isLoading: false,
  error: null,
};

export default function Home() {
  const [transcript, setTranscript] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const [gptState, setGptState] = useState<ModelState>(initialState);
  const [kimiState, setKimiState] = useState<ModelState>(initialState);
  const [geminiState, setGeminiState] = useState<ModelState>(initialState);

  const handleTranscript = async (text: string) => {
    setTranscript(text);
    setIsProcessing(true);

    // Teeno loading start
    setGptState({ response: null, isLoading: true, error: null });
    setKimiState({ response: null, isLoading: true, error: null });
    setGeminiState({ response: null, isLoading: true, error: null });

    try {
      const data: QueryResponse = await askQuestion(text);

      setGptState({
        response: data.answers.gpt4o,
        isLoading: false,
        error: null,
      });
      setKimiState({
        response: data.answers.kimi,
        isLoading: false,
        error: null,
      });
      setGeminiState({
        response: data.answers.gemini,
        isLoading: false,
        error: null,
      });
    } catch (err: any) {
      const errorMsg = err.message || "Something went wrong";
      setGptState({ response: null, isLoading: false, error: errorMsg });
      setKimiState({ response: null, isLoading: false, error: errorMsg });
      setGeminiState({ response: null, isLoading: false, error: errorMsg });
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-10">
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-2">
          🎓 Sunmarke School AI Agent
        </h1>
        <p className="text-gray-400">
          Ask anything about Sunmarke School — powered by 3 AI models
        </p>
      </div>

      {/* Voice Recorder */}
      <div className="flex justify-center mb-8">
        <VoiceRecorder
          onTranscript={handleTranscript}
          isProcessing={isProcessing}
        />
      </div>

      {/* Transcript */}
      {transcript && (
        <div className="max-w-2xl mx-auto mb-8 bg-white/10 rounded-2xl px-6 py-4 text-center">
          <p className="text-gray-400 text-xs mb-1">You asked:</p>
          <p className="text-white font-medium">"{transcript}"</p>
        </div>
      )}

      {/* 3 Column Responses */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-7xl mx-auto">
        <ModelResponse
          modelName="GPT-4o"
          state={gptState}
          color="border-green-500/40 bg-green-950/30"
        />
        <ModelResponse
          modelName="Kimi (Moonshot)"
          state={kimiState}
          color="border-blue-500/40 bg-blue-950/30"
        />
        <ModelResponse
          modelName="Gemini"
          state={geminiState}
          color="border-purple-500/40 bg-purple-950/30"
        />
      </div>
    </main>
  );
}