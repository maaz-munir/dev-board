"use server"

import { db } from "@/db"
import { boards } from "@/db/schema"
import { revalidatePath } from "next/cache"

export async function createBoard(formData: FormData) {
    const title = formData.get("title") as string

    if (!title || title.trim().length == 0){
        throw new Error("title is required")
    }

    const slug = title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")

    await db.insert(boards).values({
        title: title.trim(),
        slug,
        createdAt: new Date(),
    })

    revalidatePath("/")
}