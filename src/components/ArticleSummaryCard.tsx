import ArticleTags from "./ArticleTags"
import { ArticleWithTags } from "@/utils/data/ArticleRepository"

export default async function ArticleSummaryCard(data: ArticleWithTags) {
    return (
        <>
        <article className="article-summary-card">
            <header>
                <h2>
                    <a href={`/${data.slug}`}>{data.title}</a>
                </h2>
                <div className="article-dates">
                    <p>Published {data.publishAt.toLocaleDateString()} {data.publishAt.toLocaleDateString() == data.updatedAt.toLocaleDateString() ? "" : ` | Updated ${data.updatedAt.toLocaleDateString()}`}</p>
                </div>
                <ArticleTags tags={data.tags} />
            </header>
            
            <p>{data.summary}</p>
            
            <a href={`/${data.slug}`}>Read more</a>
        </article>
        </>
    )
}