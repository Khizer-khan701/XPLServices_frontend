"use client";
import { useTTS } from "@/hooks/useTTS";
import { ModelState } from "@/types";

interface Props {
  modelName: string;
  state: ModelState;
  color: string;
}

export default function ModelResponse({ modelName, state, color }: Props) {
  const { speak, stop } = useTTS();

  return (
    <div className={`flex flex-col rounded-2xl border ${color} p-5 h-full min-h-[400px]`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold text-white">{modelName}</h2>
        {state.response && (
          <div className="flex gap-2">
            <button
              onClick={() => speak(state.response!)}
              className="px-3 py-1 text-xs bg-white/20 hover:bg-white/30 text-white rounded-full transition"
            >
              🔊 Play
            </button>
            <button
              onClick={stop}
              className="px-3 py-1 text-xs bg-white/20 hover:bg-white/30 text-white rounded-full transition"
            >
              ⏹ Stop
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1">
        {/* Loading */}
        {state.isLoading && (
          <div className="flex flex-col gap-2 animate-pulse">
            <div className="h-3 bg-white/20 rounded w-full"></div>
            <div className="h-3 bg-white/20 rounded w-4/5"></div>
            <div className="h-3 bg-white/20 rounded w-3/5"></div>
            <p className="text-white/50 text-sm mt-4">Thinking...</p>
          </div>
        )}

        {/* Error */}
        {state.error && !state.isLoading && (
          <div className="text-red-300 text-sm bg-red-500/20 rounded-xl p-3">
            ⚠️ {state.error}
          </div>
        )}

        {/* Response */}
        {state.response && !state.isLoading && (
          <p className="text-white/90 text-sm leading-relaxed whitespace-pre-wrap">
            {state.response}
          </p>
        )}

        {/* Idle */}
        {!state.response && !state.isLoading && !state.error && (
          <p className="text-white/30 text-sm italic">
            Waiting for your question...
          </p>
        )}
      </div>
    </div>
  );
}