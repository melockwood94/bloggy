import { isAuthenticated, redirectIfNotAuthenticated } from "@/utils/auth/auth";
import { CreateArticle } from "@/utils/data/ArticleRepository";
import { GetEnabledTags } from "@/utils/data/TagRepository";
import { redirect } from "next/navigation";

export default async function NewArticle() {
    await redirectIfNotAuthenticated();
    
    const tagOptions = await (await GetEnabledTags()).map((tag, index) => {
        return (
            <option value={tag.tag} key={index}>{tag.tag}</option>
        )
    })

    const createArticle = async (data: FormData) => {
        "use server"

        if (!await isAuthenticated()) return;

        const articleData = {
            slug: data.get("slug") as string || "",
            title: data.get("title") as string || "",
            summary: data.get("summary") as string || "",
            markdown: data.get("markdown") as string || "",
            tags: data.getAll("tags") as string[],
            isPublished: data.get("isPublished") == "published" ? true : false || false
        }

        await CreateArticle(articleData);

        redirect("/admin/articles");
    }

    return (
        <div>
            <h2>Create Article</h2>
            <form action={createArticle}>
                <div className="form-group">
                    <label htmlFor="slug">Slug</label>
                    <input required type="text" className="form-control" id="slug" name="slug" />
                </div>
                <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input required type="text" className="form-control" id="title" name="title" />
                </div>
                <div className="form-group">
                    <label htmlFor="summary">Summary</label>
                    <textarea required className="form-control" name="summary" id="summary" rows={5}></textarea>
                </div>
                <div className="form-group">
                    <label htmlFor="markdown">Markdown</label>
                    <textarea required className="form-control" name="markdown" id="markdown" rows={15}></textarea>
                </div>
                <div className="form-group">
                    <label htmlFor="tags">Tags</label>
                    <select name="tags" id="tags" className="form-control" multiple={true}>
                        {tagOptions}
                    </select>
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="isPublished">Published</label>
                    <select name="isPublished" id="isPublished" className="form-control" defaultValue="draft">
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-primary my-3">Create</button>
            </form>
        </div>
    )
}