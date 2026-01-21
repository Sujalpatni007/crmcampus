import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import { getContactById, updateContact } from "@/lib/actions";

interface EditContactPageProps {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: EditContactPageProps) {
    const { id } = await params;
    const contact = await getContactById(id);

    return {
        title: contact ? `Edit ${contact.name} | Contacts CRM` : "Contact Not Found",
        description: "Edit contact details",
    };
}

export default async function EditContactPage({ params }: EditContactPageProps) {
    const { id } = await params;
    const contact = await getContactById(id);

    if (!contact) {
        notFound();
    }

    const updateContactWithId = updateContact.bind(null, id);

    return (
        <div className="max-w-2xl mx-auto">
            <div className="mb-8">
                <h1 className="text-2xl font-bold text-gray-900">Edit Contact</h1>
                <p className="text-gray-500 mt-1">
                    Update the details for {contact.name}.
                </p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <ContactForm
                    action={updateContactWithId}
                    initialData={{
                        name: contact.name,
                        phone: contact.phone,
                        email: contact.email,
                    }}
                    submitLabel="Save Changes"
                />
            </div>
        </div>
    );
}
