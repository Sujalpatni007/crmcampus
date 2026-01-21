"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

export default function SearchBar() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();
    const initialSearch = searchParams.get("search") ?? "";

    const handleSearch = (term: string) => {
        startTransition(() => {
            const params = new URLSearchParams();
            if (term) {
                params.set("search", term);
            }
            router.push(`/?${params.toString()}`);
        });
    };

    return (
        <div className="relative">
            <input
                type="text"
                placeholder="Search by name, phone, or email..."
                defaultValue={initialSearch}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
            />
            <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
            </svg>
            {isPending && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <div className="animate-spin h-5 w-5 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                </div>
            )}
        </div>
    );
}
