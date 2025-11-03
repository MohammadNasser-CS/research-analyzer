"use client";

import React from "react";

interface ListItemProps {
  index: number;
  point: string;
  color?: string;
  numbered?: boolean;
}

export default function ListItem({
  index,
  point,
  color = "cyan",
  numbered = false,
}: ListItemProps) {
  return (
    <li
      className={`flex gap-4 rounded-lg border border-gray-700 bg-gray-900/40 p-4 transition-all duration-300 ease-in-out hover:border-${color}-400/50 hover:bg-gray-800/50 hover:scale-[1.02]`}
    >
      {numbered ? (
        <span
          className={`flex h-8 w-8 items-center justify-center rounded-full bg-${color}-500/20 text-sm font-semibold text-${color}-300`}
        >
          {index + 1}
        </span>
      ) : (
        <div className={`mt-1.5 h-2 w-2 rounded-full bg-${color}-400`} />
      )}
      <p className="flex-1 leading-relaxed text-gray-200">{point}</p>
    </li>
  );
}
