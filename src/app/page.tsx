"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Upload, FileText, Trash2, Loader2 } from "lucide-react";
import type { AnalysisHistory } from "@/lib/types/analysis";
import { analyzeDocument } from "@/lib/utils/api";
import {
  loadHistory,
  saveHistory,
  clearHistory,
  addToHistory,
  updateInHistory,
  TTL_DAYS,
} from "@/lib/utils/storage";
import HistoryCard from "@/components/homepage/HistoryCard";

export default function ResearchAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [history, setHistory] = useState<AnalysisHistory[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Load history from localStorage
  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  // Save history whenever it changes
  useEffect(() => {
    if (history.length > 0) saveHistory(history);
  }, [history]);

  // Drag & Drop handlers
  const handleDrag = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    const analysisId = Date.now().toString();
    const newAnalysis: AnalysisHistory = {
      id: analysisId,
      fileName: file.name,
      status: "processing",
      date: new Date().toISOString(),
      createdAt: Date.now(),
    };

    setHistory((prev) => addToHistory(newAnalysis, prev));

    try {
      const result = await analyzeDocument(file);
      setHistory((prev) =>
        updateInHistory(analysisId, { status: "completed", result }, prev)
      );
      setFile(null);
    } catch (error) {
      console.error("Analysis error:", error);
      setHistory((prev) =>
        updateInHistory(
          analysisId,
          {
            status: "error",
            error:
              error instanceof Error
                ? error.message
                : "Failed to analyze document",
          },
          prev
        )
      );
    }
  };

  const handleViewAnalysis = (analysisId: string) => {
    router.push(`/analysis/${analysisId}`);
  };

  const handleClearHistory = () => {
    if (
      window.confirm(
        "Are you sure you want to clear all analysis history? This action cannot be undone."
      )
    ) {
      setHistory([]);
      clearHistory();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 text-gray-100">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-cyan-400 to-violet-500 bg-clip-text text-transparent mb-3 animate-fadeIn">
            AI Research Analyzer
          </h1>
          <p className="text-base sm:text-lg text-gray-400 animate-fadeIn delay-150">
            Upload your research document to generate AI-driven insights
          </p>
        </div>

        {/* Upload Section */}
        <div className="mb-12 rounded-2xl border border-gray-700/50 bg-gray-800/70 backdrop-blur-md p-8 shadow-lg transition-all hover:shadow-2xl hover:scale-[1.02] duration-500">
          <div className="space-y-8">
            <div
              className={`flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-10 sm:p-12 text-center transition-all duration-500 cursor-pointer 
                ${
                  dragActive
                    ? "border-cyan-400/80 bg-gray-700/50"
                    : "border-gray-600 bg-gray-800/50"
                }
                hover:border-cyan-400/60 hover:bg-gray-700/40`}
              onClick={() => inputRef.current?.click()}
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
            >
              <input
                ref={inputRef}
                type="file"
                accept=".pdf,.docx"
                className="hidden"
                onChange={(e) =>
                  e.target.files?.[0] && setFile(e.target.files[0])
                }
              />
              <label
                htmlFor="file-upload"
                className="flex flex-col items-center cursor-pointer"
              >
                <Upload className="mb-4 h-12 w-12 text-cyan-400 animate-bounce" />
                <span className="mb-1 text-base font-semibold text-white text-center">
                  {file?.name ?? "Drag & drop a file or click to select"}
                </span>
                <span className="text-sm text-gray-400 text-center">
                  Supported formats: PDF, DOCX
                </span>
              </label>
            </div>

            <button
              onClick={handleAnalyze}
              disabled={!file}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3 text-base font-semibold text-white shadow-lg transition-all hover:scale-[1.03] hover:shadow-2xl focus:ring-2 focus:ring-cyan-400/40 disabled:pointer-events-none disabled:opacity-50 duration-500"
            >
              <FileText className="h-5 w-5" />
              {file ? "Analyze Document" : "Select a File First"}
            </button>
          </div>
        </div>

        {/* History Section */}
        {history.length > 0 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-white animate-fadeIn">
                  Analysis History
                </h2>
                <p className="mt-1 text-sm text-gray-400 animate-fadeIn delay-100">
                  Entries automatically expire after {TTL_DAYS} day
                  {TTL_DAYS > 1 ? "s" : ""}
                </p>
              </div>
              <button
                onClick={handleClearHistory}
                className="flex items-center gap-2 rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400 transition-all hover:bg-red-500/20 hover:text-red-300 cursor-pointer duration-300"
              >
                <Trash2 className="h-4 w-4" />
                Clear History
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {history.map((item) => (
                <HistoryCard
                  key={item.id}
                  item={item}
                  onClick={() => handleViewAnalysis(item.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
