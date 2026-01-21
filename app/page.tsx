import { Suspense } from "react";
import { getContacts } from "@/lib/actions";
import SearchBar from "@/components/SearchBar";
import ContactTable from "@/components/ContactTable";

interface PageProps {
  searchParams: Promise<{ search?: string }>;
}

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;
  const search = params.search ?? "";
  const contacts = await getContacts(search);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Contacts</h1>
          <p className="text-gray-500 mt-1">
            {contacts.length} contact{contacts.length !== 1 ? "s" : ""} found
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="mb-6">
          <Suspense fallback={<div className="h-12 bg-gray-100 rounded-lg animate-pulse" />}>
            <SearchBar />
          </Suspense>
        </div>
        <ContactTable contacts={contacts} />
      </div>
    </div>
  );
}
