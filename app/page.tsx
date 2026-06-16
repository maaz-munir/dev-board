import { createBoard } from "@/lib/actions";

import { db } from "@/db";
import { boards } from "@/db/schema";
import Link from "next/link";

export default async function Home() {
  const boardsList = await db.select().from(boards);

  return (
    <main>
      <h1>Dev Board</h1>
      <form action={createBoard}>
        <input type="text" name="title" placeholder="Board Title" required />
        <button type="submit">Create Board</button>
      </form>

      <ul style={{paddingTop: "10px", display: "flex", flexDirection: "column"}}>
        {boardsList.map((board) => (
          <li key={board.id}>
            <Link href={`/board/${board.id}`}>{board.title}</Link>
          </li>
        ))}
      </ul>
    </main>
  )
}