import ArticleSummaryCard from "@/components/ArticleSummaryCard";
import { ArticleWithTags } from "@/utils/data/ArticleRepository";

export default async function ArticleSummaryList() {
    const request = await fetch("/api/articles");

    const articles = await request.json();

    const articleSummaries = articles.map((article: ArticleWithTags, index: number) => {
    return (
        <ArticleSummaryCard
        key={index}
        {...article}
        />
    )
    });

    return (
    <section>
        {articleSummaries}
    </section>
    );
}