"use client";

import { deleteContact } from "@/lib/actions";
import { useTransition } from "react";

interface DeleteButtonProps {
    contactId: string;
    contactName: string;
}

export default function DeleteButton({
    contactId,
    contactName,
}: DeleteButtonProps) {
    const [isPending, startTransition] = useTransition();

    const handleDelete = () => {
        if (confirm(`Are you sure you want to delete "${contactName}"?`)) {
            startTransition(async () => {
                await deleteContact(contactId);
            });
        }
    };

    return (
        <button
            onClick={handleDelete}
            disabled={isPending}
            className="text-red-600 hover:text-red-800 font-medium transition-colors disabled:opacity-50"
        >
            {isPending ? "Deleting..." : "Delete"}
        </button>
    );
}
