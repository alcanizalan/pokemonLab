import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/service/authService";

export default async function ProfilePage({ searchParams }: {
    searchParams: Promise<{ error?: string }>;
}) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) redirect("/login");

    const { error } = await searchParams;
    const name = user.user_metadata.name;

    return (
        <main>
            <h1>Profile</h1>
            {typeof name === "string" && name && <p>{name}</p>}
            {user.email && <p>{user.email}</p>}
            {error === "logout" && <p role="alert">Could not log out. Please try again.</p>}
            <form action={logout}>
                <button type="submit">Log out</button>
            </form>
            <Link href="/">Back to Pokémon Land</Link>
        </main>
    );
}
