"use client";

import { FileText, Loader2 } from "lucide-react";
import type { AnalysisHistory } from "@/lib/types/analysis";

interface HistoryCardProps {
  item: AnalysisHistory;
  onClick: () => void;
}

export default function HistoryCard({ item, onClick }: HistoryCardProps) {
  const statusStyles: Record<string, string> = {
    processing:
      "bg-blue-500/20 text-blue-400 flex items-center gap-2 rounded-full px-3 py-1.5",
    error:
      "bg-red-500/20 text-red-400 flex items-center gap-2 rounded-full px-3 py-1.5",
    completed:
      "bg-green-500/20 text-green-400 flex items-center gap-2 rounded-full px-3 py-1.5",
  };

  const statusDot: Record<string, string> = {
    processing: "animate-spin h-4 w-4 text-blue-400",
    error: "h-2 w-2 rounded-full bg-red-400",
    completed: "h-2 w-2 rounded-full bg-green-400",
  };

  return (
    <div
      className={`rounded-xl border border-gray-700 bg-gray-800/70 backdrop-blur-sm p-6 shadow-md transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-xl ${
        item.status === "completed"
          ? "cursor-pointer hover:border-cyan-400/60"
          : "cursor-default"
      }`}
      onClick={item.status === "completed" ? onClick : undefined}
    >
      <div className="flex flex-col justify-between h-full">
        <div className="flex items-center gap-3 mb-3">
          <FileText className="h-5 w-5 text-cyan-400" />
          <h3 className="font-semibold text-white truncate">{item.fileName}</h3>
        </div>
        <p className="text-sm text-gray-400 mb-3">
          {new Date(item.date).toLocaleDateString()} •{" "}
          {new Date(item.date).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>

        {item.status === "error" && item.error && (
          <p className="text-sm text-red-400 mb-3">{item.error}</p>
        )}

        <div className="mt-auto">
          {item.status === "processing" ? (
            <div className={statusStyles.processing}>
              <Loader2 className={statusDot.processing} />
              <span className="text-sm font-medium">Processing</span>
            </div>
          ) : item.status === "error" ? (
            <div className={statusStyles.error}>
              <div className={statusDot.error} />
              <span className="text-sm font-medium">Error</span>
            </div>
          ) : (
            <div className={statusStyles.completed}>
              <div className={statusDot.completed} />
              <span className="text-sm font-medium">Completed</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
