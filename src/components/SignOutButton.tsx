"use client"

import { authClient } from "@/utils/auth/authClient"
import { useRouter } from "next/navigation";

export default function SignOut() {
    const router = useRouter();
    return (
        <>
        <button className="btn btn-primary" onClick={async () => {
            await authClient.signOut();
            router.refresh();
        }}>Sign Out</button>
        </>
    )
}