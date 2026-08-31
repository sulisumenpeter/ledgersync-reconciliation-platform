"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition, useState, useRef, useEffect } from "react";
import { Filter } from "lucide-react";

export function FilterDropdown({ 
  paramName, 
  options 
}: { 
  paramName: string; 
  options: { label: string; value: string }[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentValue = searchParams.get(paramName) || "";

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set(paramName, value);
    } else {
      params.delete(paramName);
    }

    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`);
    });
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 border dark:border-slate-800 bg-white dark:bg-slate-950 rounded-md px-4 py-2 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-900 shadow-sm transition-colors"
      >
        <Filter className={`h-4 w-4 ${currentValue ? "text-blue-500" : ""} ${isPending ? "animate-pulse" : ""}`} />
        <span>{currentValue ? options.find(o => o.value === currentValue)?.label || "Filter" : "Filter"}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-950 border dark:border-slate-800 rounded-md shadow-lg z-10 py-1">
          <button
            className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-900 ${!currentValue ? "font-bold text-blue-600" : "text-slate-700 dark:text-slate-300"}`}
            onClick={() => handleSelect("")}
          >
            All
          </button>
          {options.map((opt) => (
            <button
              key={opt.value}
              className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 dark:hover:bg-slate-900 ${currentValue === opt.value ? "font-bold text-blue-600" : "text-slate-700 dark:text-slate-300"}`}
              onClick={() => handleSelect(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
