import AdminHomeLink from "@/components/AdminHomeLink";
import { redirectIfNotAuthenticated } from "@/utils/auth/auth";
import { GetArticles } from "@/utils/data/ArticleRepository";

export default async function ArticleConsole() {
    await redirectIfNotAuthenticated(); 
    
    const articles = await GetArticles();

    const articleList = articles.map((article, index) => {
        return (
            <tr key={index}>
                <td>
                    <a href={`/admin/articles/${article.slug}`}>{article.slug}</a>
                </td>
                <td>{article.title}</td>
                <td>{article.isPublished ? "Published" : "Draft"}</td>
                <td>{article.updatedAt.toLocaleDateString()}</td>
            </tr>
        )
    });

    return (
        <div>
            <AdminHomeLink />
            <h2>Article Console</h2>
            <a href="/admin/articles/create" className="btn btn-primary">Create Article</a>
            <table className="table">
                <thead>
                    <tr>
                        <th>Slug</th>
                        <th>Title</th>
                        <th>Published</th>
                        <th>Updated At</th>
                    </tr>
                </thead>
                <tbody>
                    {articleList}
                </tbody>
            </table>
        </div>
    )
}