import Link from "next/link";
import { login } from "@/service/authService";

export default async function LoginPage({ searchParams }: {
    searchParams: Promise<{ error?: string; status?: string }>;
}) {
    const { error, status } = await searchParams;

    return (
        <section>
            <h1>Log in</h1>
            {status === "confirm-email" && <p role="status">Check your inbox to confirm your account, then log in.</p>}
            {error === "missing" && <p role="alert">Enter your email and password.</p>}
            {error === "unconfirmed" && <p role="alert">Confirm your email using the link in your inbox, then try again.</p>}
            {error === "credentials" && <p role="alert">Could not log in. Check your email and password.</p>}
            <form action={login}>
                <label>Email <input type="email" name="email" autoComplete="email" required /></label>
                <label>Password <input type="password" name="password" autoComplete="current-password" required /></label>
                <button type="submit">Log in</button>
            </form>
            <Link href="/register">Create an account</Link>
        </section>
    );
}
