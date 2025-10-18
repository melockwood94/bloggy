import { Tag } from "@/generated/prisma";

export default function ArticleTags({ tags } : { tags : Tag[] }) {
    return (
        <>
        <div className="article-tags">
            {tags.map((tag, index) => <p key={index}>{tag.tag}</p>)}
        </div>
        </>
    )
}