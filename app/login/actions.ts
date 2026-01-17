"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";

export async function login(formData: FormData) {
  const supabase = await createClient();

  // Kinukuha natin yung values mula sa input fields
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // Kausapin si Supabase
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    // Pwede tayong mag-return ng error message dito para idisplay sa UI later
    // For now, redirect muna pabalik sa error page or same page
    return redirect("/login?error=Could not authenticate user");
  }

  // Pag successful, refresh the cache at pasok sa dashboard
  revalidatePath("/", "layout");
  redirect("/dashboard");
}

export async function signup(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  const { error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    return redirect("/login?error=Could not authenticate user");
  }

  revalidatePath("/", "layout");
  redirect("/dashboard");
}
