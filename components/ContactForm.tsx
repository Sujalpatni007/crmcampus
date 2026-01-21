"use client";

import { useActionState } from "react";
import Link from "next/link";
import type { ActionResult } from "@/lib/actions";

interface ContactFormProps {
    action: (
        prevState: ActionResult | null,
        formData: FormData
    ) => Promise<ActionResult>;
    initialData?: {
        name: string;
        phone: string;
        email: string | null;
    };
    submitLabel: string;
}

export default function ContactForm({
    action,
    initialData,
    submitLabel,
}: ContactFormProps) {
    const [state, formAction, isPending] = useActionState(action, null);

    return (
        <form action={formAction} className="space-y-6">
            {state?.error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                    {state.error}
                </div>
            )}

            <div>
                <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-700 mb-2"
                >
                    Name <span className="text-red-500">*</span>
                </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    defaultValue={initialData?.name ?? ""}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="Enter contact name"
                    required
                />
                {state?.errors?.name && (
                    <p className="mt-1 text-sm text-red-600">{state.errors.name[0]}</p>
                )}
            </div>

            <div>
                <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-2"
                >
                    Phone <span className="text-red-500">*</span>
                </label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    defaultValue={initialData?.phone ?? ""}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="Enter phone number"
                    required
                />
                {state?.errors?.phone && (
                    <p className="mt-1 text-sm text-red-600">{state.errors.phone[0]}</p>
                )}
            </div>

            <div>
                <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-2"
                >
                    Email <span className="text-gray-400">(optional)</span>
                </label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    defaultValue={initialData?.email ?? ""}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none"
                    placeholder="Enter email address"
                />
                {state?.errors?.email && (
                    <p className="mt-1 text-sm text-red-600">{state.errors.email[0]}</p>
                )}
            </div>

            <div className="flex gap-4 pt-4">
                <button
                    type="submit"
                    disabled={isPending}
                    className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isPending ? "Saving..." : submitLabel}
                </button>
                <Link
                    href="/"
                    className="flex-1 bg-gray-100 text-gray-700 py-3 px-6 rounded-lg font-medium hover:bg-gray-200 transition-all text-center"
                >
                    Cancel
                </Link>
            </div>
        </form>
    );
}
