import ContactForm from "@/components/ContactForm";
import { createContact } from "@/lib/actions";

export const metadata = {
    title: "Add Contact | Contacts CRM",
    description: "Add a new contact to your CRM",
};

export default function AddContactPage() {
    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Add New Contact</h1>
                <p className="text-gray-500 mt-1">
                    Fill in the details below to add a new contact to your CRM.
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <ContactForm action={createContact} submitLabel="Add Contact" />
            </div>
        </div>
    );
}
