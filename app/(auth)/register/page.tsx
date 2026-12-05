import Link from "next/link";
import { register } from "@/service/authService";

export default async function RegisterPage({ searchParams }: {
    searchParams: Promise<{ error?: string }>;
}) {
    const { error } = await searchParams;

    return (
        <section>
            <h1>Create an account</h1>
            {error === "missing" && <p role="alert">Complete all the fields.</p>}
            {error === "mismatch" && <p role="alert">The passwords do not match.</p>}
            {error === "signup" && <p role="alert">Could not create your account. Check your details and try again.</p>}
            <form action={register}>
                <label>Name <input type="text" name="name" autoComplete="name" required /></label>
                <label>Email <input type="email" name="email" autoComplete="email" required /></label>
                <label>Password <input type="password" name="password" autoComplete="new-password" required /></label>
                <label>Confirm password <input type="password" name="repeat-password" autoComplete="new-password" required /></label>
                <button type="submit">Register</button>
            </form>
            <Link href="/login">Log in</Link>
        </section>
    );
}
