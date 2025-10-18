import { isAuthenticated, redirectIfNotAuthenticated } from "@/utils/auth/auth";
import { GetArticle, UpdateArticle } from "@/utils/data/ArticleRepository";
import { GetEnabledTags } from "@/utils/data/TagRepository";
import { redirect } from "next/navigation";

export default async function EditArticle({ params }: {
    params: Promise<{ slug: string }>
}) {
    await redirectIfNotAuthenticated();
    
    const { slug } = await params;

    const article = await GetArticle(slug);

    const tagOptions = (await GetEnabledTags()).map((tag, index) => {
        return (
            <option value={tag.tag} key={index}>{tag.tag}</option>
        )
    })

    const updateArticle = async (data: FormData) => {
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

        await UpdateArticle(articleData);

        redirect("/admin/articles");
    }

    if (!slug || !article) {
        redirect("/admin/articles");
    }

    return (
        <div>
            <h2>Edit Article</h2>
            <form action={updateArticle}>
                <div className="form-group">
                    <label className="form-label" htmlFor="slug">Slug</label>
                    <input required type="text" className="form-control" id="slug" name="slug" defaultValue={slug} readOnly />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="title">Title</label>
                    <input required type="text" className="form-control" id="title" name="title" defaultValue={article.title} />
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="summary">Summary</label>
                    <textarea required className="form-control" name="summary" id="summary" rows={5} defaultValue={article.summary}></textarea>
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="markdown">Markdown</label>
                    <textarea required className="form-control" name="markdown" id="markdown" rows={15} defaultValue={article.markdown}></textarea>
                </div>
                <div className="form-group">
                    <label htmlFor="tags">Tags</label>
                    <select name="tags" id="tags" className="form-control" multiple={true} defaultValue={Array.from(article.tags, (tag) => tag.tag)}>
                        {tagOptions}
                    </select>
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="isPublished">Published</label>
                    <select name="isPublished" id="isPublished" className="form-control" defaultValue={article.isPublished ? "published" : "draft"}>
                        <option value="draft">Draft</option>
                        <option value="published">Published</option>
                    </select>
                </div>
                <button type="submit" className="btn btn-primary my-3">Save</button>
            </form>
        </div>
    )
}