import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core";

export const projects = pgTable("ift_projects", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(), // Feature Films, Short Films, Documentary Films, Documentary Series, Web Series, Advertising Films, Brand Films, Music Videos, Other Creative Projects
  format: text("format").notNull(),
  genre: text("genre").notNull(),
  language: text("language").notNull(),
  duration: text("duration").notNull(),
  year: text("year").notNull(),
  logline: text("logline").notNull(),
  synopsis: text("synopsis").notNull(),
  director: text("director").notNull(),
  credits: jsonb("credits").$type<Array<{ role: string; name: string }>>().notNull().default([]),
  status: text("status").notNull(), // Completed, In Production, Post-Production, Concept Development, Research, Script Development, Pre-Production, Financing
  isDocumentary: boolean("is_documentary").notNull().default(false),
  isDevelopment: boolean("is_development").notNull().default(false),
  isPrivate: boolean("is_private").notNull().default(false),
  accessCode: text("access_code"),
  collaborationNeeds: text("collaboration_needs"),
  posterTone: text("poster_tone").notNull().default("terracotta"), // terracotta, charcoal, olive, ochre, indigo-earth
  slateCode: text("slate_code").notNull().default("IFT-01"),
  featured: boolean("featured").notNull().default(false),
  trailerUrl: text("trailer_url"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const teamMembers = pgTable("ift_team_members", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  orderNum: integer("order_num").notNull(),
  name: text("name").notNull(),
  roles: text("roles").notNull(),
  teamGroup: text("team_group").notNull(),
  location: text("location").notNull(),
  bio: text("bio").notNull(),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
  isCore: boolean("is_core").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const journalArticles = pgTable("ift_journal_articles", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  author: text("author").notNull().default("Indian Folk Talkies Editorial"),
  readTime: text("read_time").notNull().default("4 min read"),
  featured: boolean("featured").notNull().default(false),
  publishedAt: timestamp("published_at", { withTimezone: true }).notNull().defaultNow(),
});

export const enquiries = pgTable("ift_enquiries", {
  id: serial("id").primaryKey(),
  fullName: text("full_name").notNull(),
  organisation: text("organisation").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  category: text("category").notNull(),
  projectName: text("project_name").notNull(),
  description: text("description").notNull(),
  budgetRange: text("budget_range"),
  timeline: text("timeline"),
  referenceLink: text("reference_link"),
  status: text("status").notNull().default("New"), // New, Under Review, Responded, Archived
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
export type TeamMember = typeof teamMembers.$inferSelect;
export type JournalArticle = typeof journalArticles.$inferSelect;
export type Enquiry = typeof enquiries.$inferSelect;
