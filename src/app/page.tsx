import ArticleSummaryCard from "@/components/ArticleSummaryCard";
import { GetPublishedArticles } from "@/utils/data/ArticleRepository";
import { redirect } from "next/navigation";

export default async function Home({ searchParams } : {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const { q } = await searchParams;
  const articles = await GetPublishedArticles(q);

  const search = async (formdata: FormData) => {
    "use server"
    redirect(`/?q=${formdata.get("query")}`);
  }
  
  return (
    <div>
      <div>
        <form action={search}>
          <div className="input-group">
            <input type="text" id="query" name="query" defaultValue={q} placeholder="Search..." className="form-control" />
            <button type="submit" className="btn btn-outline-secondary">Search</button>
          </div>
        </form>
      </div>

      <section>
        {
          articles.map((article, index) => 
            <ArticleSummaryCard 
              key={index}
              {...article}            />
          )
        }
      </section>
    </div>
  );
}
