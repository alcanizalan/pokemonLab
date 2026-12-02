import { register } from "@/service/authService"

export default function RegisterPage() {
    return (
        <section>
            <form action={register}>
                <input type="email" placeholder="Email" />
                <input type="password" placeholder="Password" />
                <input type="password" placeholder="Confirm Password" />
                <button type="submit">Register</button>
            </form>
        </section>
    )
}