"use client"

import { authClient } from "@/utils/auth/authClient"

export default function LoginPage() {
    const handleLogin = async () => {
        await authClient.signIn.oauth2({
            providerId: "oauth",
            callbackURL: "/admin"
        });
    }

    return (
        <>
        <button className="btn btn-primary" onClick={handleLogin}>Sign in</button>
        </>
    )
}