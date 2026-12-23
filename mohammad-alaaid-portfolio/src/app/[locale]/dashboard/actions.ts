"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

const projectSchema = z.object({
  title: z.string().trim().min(2).max(100),
  description: z.string().trim().min(5).max(500),
  url: z.union([z.literal(""), z.string().url()]).optional(),
  tech: z.string().max(200).optional(),
});

async function requireUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/en/login");
  return { supabase, user };
}

export async function addProject(formData: FormData) {
  const { supabase } = await requireUser();
  const parsed = projectSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    url: formData.get("url") ?? "",
    tech: formData.get("tech") ?? "",
  });
  if (!parsed.success) throw new Error("Invalid project data.");
  const { title, description, url, tech } = parsed.data;
  const { error } = await supabase.from("projects").insert({
    title, description, url: url || null,
    tech: (tech || "").split(",").map(s => s.trim()).filter(Boolean),
    published: true,
  });
  if (error) throw new Error("Could not save project.");
  revalidatePath("/en");
  revalidatePath("/ar");
  revalidatePath("/en/dashboard");
  revalidatePath("/ar/dashboard");
}

export async function deleteProject(formData: FormData) {
  const { supabase } = await requireUser();
  const id = String(formData.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid project ID.");
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw new Error("Could not delete project.");
  revalidatePath("/en");
  revalidatePath("/ar");
  revalidatePath("/en/dashboard");
  revalidatePath("/ar/dashboard");
}

export async function signOut() {
  const { supabase } = await requireUser();
  await supabase.auth.signOut();
  redirect("/en");
}
