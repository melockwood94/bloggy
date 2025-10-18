import { redirectIfNotAuthenticated } from "@/utils/auth/auth"

export default async function AdminConsole() {
    await redirectIfNotAuthenticated();

    return (
        <div>
            <h2>Admin Console</h2>
            <div className="navbar navbar-light">
                <ul className="navbar-nav">
                    <li className="nav-item">
                        <a href="/admin/articles" className="nav-link">Articles</a>
                    </li>
                    <li className="nav-item">
                        <a href="/admin/tags" className="nav-link">Tags</a>
                    </li>
                    <li className="nav-item">
                        <a href="/admin/gallery" className="nav-link">Gallery</a>
                    </li>
                </ul>
            </div>
        </div>
    )
}