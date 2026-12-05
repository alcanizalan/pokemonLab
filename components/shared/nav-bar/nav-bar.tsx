import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import styles from "./nav-bar.module.css";

export default async function NavBar() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    return (
        <nav className={styles.navBar}>
            <Link href="/pokedex">Pokédex</Link>
            <Link href="/whos-that-pokemon">Who&apos;s that Pokémon?</Link>
            {user ? <Link href="/profile">Profile</Link> : <Link href="/login">Log in</Link>}
        </nav>
    );
}
