import Link from "next/link";

export default function NotFound() {
    return (
        <div className="text-center py-12">
            <svg
                className="mx-auto h-16 w-16 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
            </svg>
            <h2 className="mt-4 text-2xl font-bold text-gray-900">Contact Not Found</h2>
            <p className="mt-2 text-gray-500">
                The contact you&apos;re looking for doesn&apos;t exist or has been deleted.
            </p>
            <Link
                href="/"
                className="mt-6 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
                Back to Contacts
            </Link>
        </div>
    );
}
