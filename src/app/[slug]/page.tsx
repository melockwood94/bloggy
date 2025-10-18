import Article from "@/components/Article";
import { redirectIfNotAuthenticated } from "@/utils/auth/auth";
import { GetArticle } from "@/utils/data/ArticleRepository";

export default async function Post({ params }: {
    params: Promise<{ slug: string}>
}) {    
    const { slug } = await params;

    const article = await GetArticle(slug);

    if (!slug || !article) {
        return (
            <></>
        )
    }

    return (
        <>
        <Article {...article} />
        </>
    )
}