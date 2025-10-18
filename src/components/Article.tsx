import { ArticleWithTags } from "@/utils/data/ArticleRepository";
import Markdown from "react-markdown";
import ArticleTags from "./ArticleTags";

export default function Article(data: ArticleWithTags) {
    return (
        <>
        <section>
            <header>
                <h2>{data.title}</h2>
                <div className="article-dates">
                    <p>Published {data.publishAt.toLocaleDateString()} {data.publishAt.toLocaleDateString() == data.updatedAt.toLocaleDateString() ? "" : ` | Updated ${data.updatedAt.toLocaleDateString()}`}</p>
                </div>
                <ArticleTags tags={data.tags} />
            </header>
            <article>
                <Markdown>{data.markdown}</Markdown>
            </article>
        </section>
        </>
    )
}