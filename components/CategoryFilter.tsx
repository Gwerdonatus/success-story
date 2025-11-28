"use client";
import { useState } from "react";

interface CategoryFilterProps {
  categories?: string[];
  onChange?: (category: string) => void;
  initial?: string;
}

export default function CategoryFilter({
  categories = [],
  onChange,
  initial = "All",
}: CategoryFilterProps) {
  const [selected, setSelected] = useState<string>(initial);

  function handle(c: string) {
    setSelected(c);
    if (onChange) onChange(c);
  }

  return (
    <div className="flex gap-2 flex-wrap">
      {["All", ...categories].map((c) => (
        <button
          key={c}
          onClick={() => handle(c)}
          className={`px-3 py-1 rounded-full text-sm transition-smooth ${
            selected === c
              ? "bg-indigo-600 text-white"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
