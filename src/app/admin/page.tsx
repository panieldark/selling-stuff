import { AdminClient } from "@/components/admin-client";
import { AdminGate } from "@/components/admin-gate";
import { listInquiries, listItems } from "@/db/queries";
import { isAdminAuthenticated } from "@/lib/admin";

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminGate />;
  }

  const [items, inquiries] = await Promise.all([listItems(), listInquiries()]);

  return (
    <main className="min-h-screen bg-white px-4 py-6 text-black sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px]">
        <AdminClient
          items={items}
          inquiries={inquiries}
          uploadthingEnabled={Boolean(process.env.UPLOADTHING_TOKEN)}
        />
      </div>
    </main>
  );
}
