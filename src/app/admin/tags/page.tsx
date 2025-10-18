import AdminHomeLink from "@/components/AdminHomeLink";
import { redirectIfNotAuthenticated } from "@/utils/auth/auth";
import { GetTags } from "@/utils/data/TagRepository"

export default async function TagConsole() {
    await redirectIfNotAuthenticated();
    
    const tags = await GetTags();

    const tagList = tags.map((tag, index) => {
        return (
            <tr key={index}>
                <td>
                    <a href={`/admin/tags/${tag.tag}`}>{tag.tag}</a>
                </td>
                <td>{tag.isEnabled ? "Enabled" : "Disabled"}</td>
            </tr>
        )
    })

    return (
        <div>
            <AdminHomeLink />
            <h2>Tag Console</h2>
            <a href="/admin/tags/create" className="btn btn-primary">Create Tag</a>
            <table className="table">
                <thead>
                    <tr>
                        <th>Tag</th>
                        <th>Enabled</th>
                    </tr>
                </thead>
                <tbody>
                    {tagList}
                </tbody>
            </table>
        </div>
    )
}