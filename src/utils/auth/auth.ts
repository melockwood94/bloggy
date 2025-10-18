import { betterAuth } from "better-auth";
import { genericOAuth } from "better-auth/plugins";
import Database from "better-sqlite3";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export const auth = betterAuth({
    database: new Database("./auth.db"),
    plugins: [
        genericOAuth({
            config: [
                {
                    providerId: "oauth",
                    clientId: process.env.CLIENT_ID as string,
                    clientSecret: process.env.CLIENT_SECRET,
                    discoveryUrl: process.env.DISCOVERY_URL
                }
            ]
        })
    ]
});

export async function redirectIfNotAuthenticated() {
    if (!await isAuthenticated()) redirect("/");
}

export async function isAuthenticated() {
    const session = await auth.api.getSession({
        headers: await headers()
    })

    return session ? true : false;
}