"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

export async function signup(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirm-password") as string;

  // Validate passwords match
  if (password !== confirmPassword) {
    return redirect("/signup?error=Passwords do not match");
  }

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    return redirect("/signup?error=Could not create account");
  }

  // Pag successful, refresh the cache at pasok sa dashboard
  revalidatePath("/", "layout");
  redirect("/dashboard");
}
