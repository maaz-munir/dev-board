import { db } from "@/db"
import { boards } from "@/db/schema"
import { eq } from "drizzle-orm"
import { notFound } from "next/navigation"
import { getBoardWithColumnsAndCards } from "@/lib/queries"

export default async function BoardPage({
    params,
}:{
    params: Promise <{id: string}> // next js now deals route params as async
}){
    const { id } = await params
    const boardId = Number(id)

    if (!Number.isInteger(boardId) || boardId < 0) {
        notFound()
    }

    const board = await getBoardWithColumnsAndCards(Number(id));
    if (!board){
        notFound()
    }

    return (
        <main>
            <h1>{board.title}</h1>
            <div style={{display: "flex", gap: "1rem"}}>
                {board.columns.map((column) => (
                    <div key={column.id} style={{ border: "1px solid #ccc", padding: "0.5rem", minWidth: "200px" }}>
                        <h2>{column.title}</h2>
                        <ul>
                        {column.cards.map((card) => (
                            <li key={card.id}>{card.title}</li>
                        ))}
                        </ul>
                </div>
                ))}

            </div>
        </main>
    )
}