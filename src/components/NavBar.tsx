import { auth } from "@/utils/auth/auth"
import { headers } from "next/headers"
import SignOut from "./SignOutButton"

export default async function NavBar() {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    return (
        <>
        <nav>
            <div id="nav-bar-logo">
                <h1>
                    <a href="/">Rogue Array Blog</a>
                </h1>
            </div>
            {
                session ? 
                <div id="sign-out-button">
                    <SignOut />
                </div> : <></>

            }
        </nav>
        </>
    )
}