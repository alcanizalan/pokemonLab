"use server"

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function getOneGachapon(){
    const supabase = await createClient();

    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
        console.error("User not authenticated");
        redirect("/login");
    }
}