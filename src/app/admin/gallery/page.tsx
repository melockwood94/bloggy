import AdminHomeLink from "@/components/AdminHomeLink";
import { redirectIfNotAuthenticated } from "@/utils/auth/auth";

export default async function GalleryConsole() {
    await redirectIfNotAuthenticated();

    return (
        <div>
            <AdminHomeLink />
            <h2>Gallery Console</h2>
        </div>
    )
}