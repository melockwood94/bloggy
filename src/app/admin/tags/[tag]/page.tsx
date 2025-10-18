import { isAuthenticated, redirectIfNotAuthenticated } from "@/utils/auth/auth";
import { GetTag, UpdateTag } from "@/utils/data/TagRepository";
import { redirect } from "next/navigation";

export default async function EditTag({ params } : {
    params: Promise<{ tag: string }>
}) {
    await redirectIfNotAuthenticated();
    
    const { tag } = await params;

    const tagRecord = await GetTag(decodeURIComponent(tag));

    const updateTag = async (data: FormData) => {
        "use server"

        if (!await isAuthenticated()) return;

        const tagData = {
            tag: data.get("tag") as string || "",
            isEnabled: data.get("isEnabled") == "enabled" ? true : false || false
        }

        await UpdateTag(tagData);

        redirect("/admin/tags");
    }

    if (!tag || !tagRecord) {
        redirect("/admin/tags");
    }

    return (
        <div>
            <h2>Create Tag</h2>
            <form action={updateTag}>
                <div className="form-group">
                    <label htmlFor="tag">Tag</label>
                    <input required readOnly type="text" className="form-control" id="tag" name="tag" defaultValue={tagRecord.tag} />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="isEnabled">Status</label>
                    <select name="isEnabled" id="isEnabled" className="form-control" defaultValue={tagRecord.isEnabled ? "enabled" : "disabled"}>
                        <option value="disabled">Disabled</option>
                        <option value="enabled">Enabled</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-primary my-3">Create</button>
            </form>
        </div>
    )
}