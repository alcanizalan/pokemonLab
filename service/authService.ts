"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

function readField(formData: FormData, name: string) {
    const value = formData.get(name);
    return typeof value === "string" ? value : "";
}

export async function login(formData: FormData) {
    const email = readField(formData, "email").trim();
    const password = readField(formData, "password");
    if (!email || !password) redirect("/login?error=missing");

    const supabase = await createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error?.code === "email_not_confirmed") redirect("/login?error=unconfirmed");
    if (error) redirect("/login?error=credentials");

    revalidatePath("/", "layout");
    redirect("/");
}

export async function register(formData: FormData) {
    const name = readField(formData, "name").trim();
    const email = readField(formData, "email").trim();
    const password = readField(formData, "password");
    if (!name || !email || !password) redirect("/register?error=missing");
    if (password !== readField(formData, "repeat-password")) redirect("/register?error=mismatch");

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { name } },
    });
    if (error) {
        console.error("Error de registro en Supabase", error.code, error.message);
        redirect("/register?error=signup");
    }
    if (!data.session) redirect("/login?status=confirm-email");

    

    revalidatePath("/", "layout");
    redirect("/");
}

export async function logout() {
    const supabase = await createClient();
    const { error } = await supabase.auth.signOut({ scope: "local" });
    if (error) redirect("/profile?error=logout");

    revalidatePath("/", "layout");
    redirect("/");
}
