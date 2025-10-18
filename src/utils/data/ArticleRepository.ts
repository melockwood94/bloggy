import { Prisma, PrismaClient } from "@/generated/prisma";

const db = new PrismaClient();

export type ArticleWithTags = Prisma.ArticleGetPayload<{include: {tags: true}}>

export type ArticleCreateDto = {
    slug: string,
    title: string,
    summary: string,
    markdown: string,
    tags: string[]
    isPublished: boolean
}

export type ArticleUpdateDto = {
    slug: string,
    title: string,
    summary: string,
    markdown: string,
    tags: string[],
    isPublished: boolean
}

export async function GetArticle(slug: string) {
    return await db.article.findFirst({
        where: {
            slug: slug
        },
        include: {
            tags: {
                where: {
                    isEnabled: true
                },
                orderBy: {
                    tag: "asc"
                }
            }
        }
    });
}

export async function GetPublishedArticles(query?: string | string[] | undefined) {
    const q = Array.isArray(query) ? query.join(' ') : query;

    return await db.article.findMany({
        where:  q ?
        {
            AND: [
                {
                    isPublished: true
                },
                {
                    OR: [
                        {
                            title: {
                                contains: q as string
                            }
                        },
                        {
                            summary: {
                                contains: q as string
                            }
                        },
                        {
                            markdown: {
                                contains: q as string
                            }
                        }
                    ]
                } 
            ]
        } :
        {
            isPublished: true
        },
        include: {
            tags: {
                where: {
                    isEnabled: true
                },
                orderBy: {
                    tag: "asc"
                }
            }
        },
        orderBy: {
            publishAt: "desc"
        }
    })
}

export async function GetArticles() {
    return await db.article.findMany({
        orderBy: {
            publishAt: "desc"
        },
        include: {
            tags: true
        }
    });
}

export async function CreateArticle(data: ArticleCreateDto) {
    return await db.article.create({
        data: {
            slug: data.slug,
            title: data.title,
            summary: data.summary,
            markdown: data.markdown,
            isPublished: data.isPublished,
            tags: {
                connect: Array.from(data.tags, (tag) => {
                    return {tag}
                })
            }
        }
    });
}

export async function UpdateArticle(data: ArticleUpdateDto) {
    return await db.article.update({
        where: {
            slug: data.slug
        },
        data: {
            title: data.title,
            summary: data.summary,
            markdown: data.markdown,
            isPublished: data.isPublished,
            tags: {
                set: [],
                connect: Array.from(data.tags, (tag) => {
                    return {tag}
                })
            }
        }
    });
}