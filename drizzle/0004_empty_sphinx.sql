CREATE TABLE "orders" (
	"id" serial PRIMARY KEY NOT NULL,
	"items" json NOT NULL,
	"total" integer NOT NULL,
	"status" varchar(20) DEFAULT 'pending' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
