"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { Search } from "lucide-react";

export function SearchInput({ placeholder = "Search..." }: { placeholder?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();

  const handleSearch = (term: string) => {
    const params = new URLSearchParams(searchParams);
    if (term) {
      params.set("query", term);
    } else {
      params.delete("query");
    }

    startTransition(() => {
      router.replace(`${pathname}?${params.toString()}`);
    });
  };

  return (
    <div className="flex items-center space-x-2 bg-white dark:bg-slate-950 border dark:border-slate-800 rounded-md px-3 py-2 w-96 shadow-sm">
      <Search className={`h-4 w-4 text-slate-400 ${isPending ? "animate-pulse" : ""}`} />
      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 outline-none text-sm bg-transparent dark:text-slate-100 placeholder-slate-400"
        defaultValue={searchParams.get("query")?.toString()}
        onChange={(e) => {
          handleSearch(e.target.value);
        }}
      />
    </div>
  );
}
