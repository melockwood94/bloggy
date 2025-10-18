import { isAuthenticated, redirectIfNotAuthenticated } from "@/utils/auth/auth";
import { CreateTag } from "@/utils/data/TagRepository";
import { redirect } from "next/navigation";

export default async function NewTag() {
    await redirectIfNotAuthenticated();
    
    const createTag = async (data: FormData) => {
        "use server"

        if (!await isAuthenticated()) return;

        const tagData = {
            tag: data.get("tag") as string || "",
            isEnabled: data.get("isEnabled") == "enabled" ? true : false || false
        }

        await CreateTag(tagData);

        redirect("/admin/tags");
    }

    return (
        <div>
            <h2>Create Tag</h2>
            <form action={createTag}>
                <div className="form-group">
                    <label htmlFor="tag">Tag</label>
                    <input required type="text" className="form-control" id="tag" name="tag" />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="isEnabled">Status</label>
                    <select name="isEnabled" id="isEnabled" className="form-control" defaultValue="disabled">
                        <option value="disabled">Disabled</option>
                        <option value="enabled">Enabled</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-primary my-3">Create</button>
            </form>
        </div>
    )
}