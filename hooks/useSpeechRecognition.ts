"use client";
import { useState, useRef, useCallback } from "react";
import { VoiceState } from "@/types";

export function useSpeechRecognition() {
  const [transcript, setTranscript] = useState("");
  const [voiceState, setVoiceState] = useState<VoiceState>("idle");
  const recognitionRef = useRef<any>(null);
  const transcriptRef = useRef(""); // Latest transcript for immediate access

  const startRecording = useCallback(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Your browser does not support Speech Recognition. Use Chrome.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = true;
    recognition.continuous = false;

    recognition.onstart = () => setVoiceState("recording");

    recognition.onresult = (event: any) => {
      let fullTranscript = "";
      for (let i = 0; i < event.results.length; i++) {
        fullTranscript += event.results[i][0].transcript;
      }

      // 🔄 Auto-Correction Mapping for Sunmarke School
      const mapping: Record<string, string> = {
        "sun market": "Sunmarke",
        "sun mark": "Sunmarke",
        "sun marke": "Sunmarke",
        "san mark": "Sunmarke",
        "some market": "Sunmarke",
        "sunmark": "Sunmarke",
      };

      let correctedText = fullTranscript;
      Object.keys(mapping).forEach((key) => {
        const regex = new RegExp(key, "gi");
        correctedText = correctedText.replace(regex, mapping[key]);
      });

      const cleanText = correctedText.trim();
      setTranscript(cleanText);
      transcriptRef.current = cleanText; // Update ref for immediate access
    };

    recognition.onend = () => setVoiceState("idle");

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setVoiceState("idle");
    };

    recognitionRef.current = recognition;
    recognition.start();
  }, []);

  const stopRecording = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setVoiceState("idle");
    }
  }, []);

  return { transcript, voiceState, startRecording, stopRecording, setTranscript, transcriptRef };
}