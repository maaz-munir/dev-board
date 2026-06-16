import { db } from "@/db"
import { boards } from "@/db/schema"
import { eq } from "drizzle-orm"

export async function getBoardWithColumnsAndCards(id: number) {
  return db.query.boards.findFirst({
    where: eq(boards.id, id),
    with: {
      columns: {
        with: { cards: true },
      },
    },
  })
}