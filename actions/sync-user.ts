"use server";

import { currentUser } from "@clerk/nextjs/server";
import { createClient } from "@supabase/supabase-js";

export async function syncUser() {
  const user = await currentUser();

  if (!user) {
    return { error: "User not found" };
  }

  // Create a Supabase client with the Service Role Key for admin privileges
  // We do not share this client to the client-side
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co',
    process.env.SUPABASE_SERVICE_ROLE_KEY || 'placeholder-key'
  );

  const { error } = await supabase.from("users").upsert({
    id: user.id, // Use Clerk ID as the primary key
    email: user.emailAddresses[0]?.emailAddress,
    name: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
    // avatar_url: user.imageUrl,
    created_at: new Date().toISOString(),
  });

  if (error) {
    console.error("Error syncing user to Supabase:", error);
    return { error: error.message };
  }

  return { success: true };
}
