import { syncUser } from "@/actions/sync-user";
import { redirect } from "next/navigation";
import { currentUser } from "@clerk/nextjs/server";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await currentUser();

  if (!user) {
    redirect("/");
  }

  // Sync user to Supabase on every dashboard visit
  // This ensures data is up to date and user exists in DB
  await syncUser();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-4">Welcome, {user.firstName}!</h1>
      <p className="text-muted-foreground mb-8">
        You are now synced with our database.
      </p>
      
      <div className="p-6 border rounded-lg shadow-sm bg-card text-card-foreground">
        <h2 className="text-xl font-semibold mb-2">User Details</h2>
        <p><strong>ID:</strong> {user.id}</p>
        <p><strong>Email:</strong> {user.emailAddresses[0]?.emailAddress}</p>
      </div>
    </div>
  );
}
