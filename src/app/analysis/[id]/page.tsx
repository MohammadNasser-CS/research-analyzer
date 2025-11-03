"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  FileText,
  Sparkles,
  HelpCircle,
  Download,
  Calendar,
  Loader2,
} from "lucide-react";
import type { AnalysisHistory } from "@/lib/types/analysis";
import { loadHistory } from "@/lib/utils/storage";
import { exportToPDF } from "@/lib/utils/export";
import StatCard from "@/components/analysis-page/StatCard";
import ListItem from "@/components/analysis-page/ListItem";

export default function AnalysisPage() {
  const params = useParams();
  const router = useRouter();
  const [analysis, setAnalysis] = useState<AnalysisHistory | null>(null);

  useEffect(() => {
    const history = loadHistory();
    const found = history.find((item) => item.id === params.id);
    if (found) setAnalysis(found);
  }, [params.id]);

  const handleExportToPDF = () => {
    if (!analysis?.result) return;
    exportToPDF(analysis.fileName, analysis.result);
  };

  // 🌀 Loading State
  if (!analysis) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 text-gray-100">
        <div className="text-center animate-fadeIn">
          <Loader2 className="mx-auto mb-4 h-8 w-8 animate-spin text-cyan-400" />
          <p className="text-gray-400">Loading analysis...</p>
        </div>
      </div>
    );
  }

  // ⚠️ No Results / Error State
  if (!analysis.result) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 text-gray-100 animate-fadeIn">
        <FileText className="mb-4 h-12 w-12 text-gray-500" />
        <p className="text-gray-400">
          Analysis not found or still processing...
        </p>
      </div>
    );
  }

  // ✅ Main Page
  const { summary, insights, questions } = analysis.result;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 text-gray-100">
      {/* HEADER BAR */}
      <div className="sticky top-0 z-10 border-b border-gray-700/50 bg-gray-900/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-300 transition-all duration-300 ease-in-out hover:bg-gray-800 hover:text-cyan-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </button>

          <div className="flex gap-2">
            <button
              onClick={handleExportToPDF}
              className="flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-lg transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              <Download className="h-4 w-4" />
              PDF
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 animate-fadeIn">
        {/* FILE TITLE */}
        <div className="mb-10">
          <h1 className="mb-3 text-4xl font-extrabold tracking-tight text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-violet-500 bg-clip-text">
            {analysis.fileName}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {new Date(analysis.date).toLocaleDateString()} •{" "}
              {new Date(analysis.date).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </div>
          </div>
        </div>

        {/* ANALYSIS STATS */}
        <div className="mb-12 grid gap-4 sm:grid-cols-3">
          <StatCard
            icon={FileText}
            color="blue"
            title="Summary"
            value={`${summary.summary.split(" ").length} words`}
          />
          <StatCard
            icon={Sparkles}
            color="cyan"
            title="Key Insights"
            value={`${insights.points.length} points`}
          />
          <StatCard
            icon={HelpCircle}
            color="violet"
            title="Questions"
            value={`${questions.points.length} items`}
          />
        </div>

        {/* SUMMARY */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <FileText className="h-5 w-5 text-blue-400" />
            <h2 className="text-2xl font-bold text-white">Summary</h2>
          </div>
          <div className="rounded-2xl border border-gray-700 bg-gray-800/60 p-6 shadow-md transition-all duration-300 ease-in-out hover:shadow-lg hover:border-blue-400/50">
            <p className="text-base leading-relaxed text-gray-200">
              {summary.summary}
            </p>
          </div>
        </section>

        {/* INSIGHTS */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <Sparkles className="h-5 w-5 text-cyan-400" />
            <h2 className="text-2xl font-bold text-white">Key Insights</h2>
          </div>
          <div className="rounded-2xl border border-gray-700 bg-gray-800/60 p-6 shadow-md transition-all duration-300 ease-in-out hover:shadow-lg hover:border-cyan-400/50">
            <p className="mb-6 text-sm text-gray-400">{insights.text}</p>
            <ul className="space-y-3">
              {insights.points.map((point, index) => (
                <ListItem
                  key={index}
                  index={index}
                  point={point}
                  color="cyan"
                />
              ))}
            </ul>
          </div>
        </section>

        {/* QUESTIONS */}
        <section>
          <div className="mb-4 flex items-center gap-3">
            <HelpCircle className="h-5 w-5 text-violet-400" />
            <h2 className="text-2xl font-bold text-white">
              Research Questions
            </h2>
          </div>
          <div className="rounded-2xl border border-gray-700 bg-gray-800/60 p-6 shadow-md transition-all duration-300 ease-in-out hover:shadow-lg hover:border-violet-400/50">
            <p className="mb-6 text-sm text-gray-400">{questions.text}</p>
            <ol className="space-y-4">
              {questions.points.map((point, index) => (
                <ListItem
                  key={index}
                  index={index}
                  point={point}
                  color="violet"
                  numbered
                />
              ))}
            </ol>
          </div>
        </section>

        {/* EXPORT FOOTER */}
        <div className="mt-12 rounded-2xl border border-gray-700 bg-gray-800/60 p-8 text-center shadow-md transition-all duration-300 ease-in-out hover:shadow-lg hover:border-cyan-400/50">
          <h3 className="mb-2 text-lg font-semibold text-white">
            Ready to export your analysis?
          </h3>
          <p className="mb-6 text-sm text-gray-400">
            Download your research results in Excel or PDF format for sharing or
            archiving.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <button
              onClick={handleExportToPDF}
              className="flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-violet-600 px-6 py-3 text-base font-semibold text-white shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              <Download className="h-5 w-5" />
              Export to PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
