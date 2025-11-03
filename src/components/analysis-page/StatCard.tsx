"use client";

import React from "react";

interface StatCardProps {
  icon: React.ComponentType<any>;
  color: string;
  title: string;
  value: string;
}

export default function StatCard({
  icon: Icon,
  color,
  title,
  value,
}: StatCardProps) {
  return (
    <div
      className={`rounded-xl border border-gray-700 bg-gray-800/70 p-5 shadow-sm transition-all duration-300 ease-in-out hover:border-${color}-400/60 hover:shadow-lg hover:scale-[1.03]`}
    >
      <div className="flex items-center gap-3">
        <div
          className={`rounded-lg bg-${color}-500/20 p-2 transition-all duration-300 ease-in-out`}
        >
          <Icon className={`h-5 w-5 text-${color}-400`} />
        </div>
        <div>
          <p className="text-xs text-gray-400">{title}</p>
          <p className="text-lg font-semibold text-gray-100">{value}</p>
        </div>
      </div>
    </div>
  );
}
