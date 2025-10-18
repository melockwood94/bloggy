import { PrismaClient } from "@/generated/prisma";

const db = new PrismaClient();

export type TagCreateDto = {
    tag: string,
    isEnabled: boolean
}

export type TagUpdateDto = {
    tag: string,
    isEnabled: boolean
}

export async function GetEnabledTags() {
    return await db.tag.findMany({
        where: {
            isEnabled: true
        },
        orderBy: {
            tag: "asc"
        }
    });
}

export async function GetTag(tag: string) {
    return await db.tag.findFirst({
        where: {
            tag: tag
        }
    })
}

export async function GetTags() {
    return await db.tag.findMany({
        orderBy: {
            tag: "asc"
        }
    });
}

export async function CreateTag(data: TagCreateDto) {
    return await db.tag.create({
        data: {
            tag: data.tag,
            isEnabled: data.isEnabled
        }
    })
}

export async function UpdateTag(data: TagUpdateDto) {
    return await db.tag.update({
        where: {
            tag: data.tag
        },
        data: {
            isEnabled: data.isEnabled
        }
    })
}