import Link from "next/link";
import DeleteButton from "./DeleteButton";

interface Contact {
    id: string;
    name: string;
    phone: string;
    email: string | null;
    createdAt: Date;
    updatedAt: Date;
}

interface ContactTableProps {
    contacts: Contact[];
}

export default function ContactTable({ contacts }: ContactTableProps) {
    if (contacts.length === 0) {
        return (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
                <svg
                    className="mx-auto h-12 w-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                </svg>
                <h3 className="mt-4 text-lg font-medium text-gray-900">
                    No contacts found
                </h3>
                <p className="mt-2 text-gray-500">
                    Get started by adding your first contact.
                </p>
                <Link
                    href="/add"
                    className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                    Add Contact
                </Link>
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="w-full">
                <thead>
                    <tr className="border-b border-gray-200">
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">
                            Name
                        </th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">
                            Phone
                        </th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">
                            Email
                        </th>
                        <th className="text-left py-4 px-4 font-semibold text-gray-700">
                            Created
                        </th>
                        <th className="text-right py-4 px-4 font-semibold text-gray-700">
                            Actions
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {contacts.map((contact) => (
                        <tr
                            key={contact.id}
                            className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                        >
                            <td className="py-4 px-4">
                                <span className="font-medium text-gray-900">{contact.name}</span>
                            </td>
                            <td className="py-4 px-4 text-gray-600">{contact.phone}</td>
                            <td className="py-4 px-4 text-gray-600">
                                {contact.email || (
                                    <span className="text-gray-400 italic">—</span>
                                )}
                            </td>
                            <td className="py-4 px-4 text-gray-500 text-sm">
                                {new Date(contact.createdAt).toLocaleDateString()}
                            </td>
                            <td className="py-4 px-4">
                                <div className="flex justify-end gap-4">
                                    <Link
                                        href={`/edit/${contact.id}`}
                                        className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                                    >
                                        Edit
                                    </Link>
                                    <DeleteButton
                                        contactId={contact.id}
                                        contactName={contact.name}
                                    />
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
