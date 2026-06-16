import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core"

export const boards = sqliteTable("boards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  isPublic: integer("is_public", { mode: "boolean" }).notNull().default(false),
  publishedSnapshot: text("published_snapshot", { mode: "json" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
})

export const columns = sqliteTable("columns", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  boardId: integer("board_id")
    .notNull()
    .references(() => boards.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  position: integer("position").notNull(),
})

export const cards = sqliteTable("cards", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  columnId: integer("column_id")
    .notNull()
    .references(() => columns.id, { onDelete: "cascade" }),
  title: text("title").notNull(),
  position: integer("position").notNull(),
})