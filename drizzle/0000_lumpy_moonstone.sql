CREATE TABLE "admin_users" (
	"id" text PRIMARY KEY NOT NULL,
	"username" text NOT NULL,
	"password_hash" text NOT NULL,
	"role" text DEFAULT 'superadmin' NOT NULL,
	"name" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "admin_users_username_unique" UNIQUE("username")
);
--> statement-breakpoint
CREATE TABLE "contact_messages" (
	"id" text PRIMARY KEY NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text NOT NULL,
	"project_type" text NOT NULL,
	"message" text NOT NULL,
	"property_reference" text,
	"consent" boolean DEFAULT true NOT NULL,
	"status" text DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "estimation_requests" (
	"id" text PRIMARY KEY NOT NULL,
	"property_type" text NOT NULL,
	"transaction" text NOT NULL,
	"surface" integer NOT NULL,
	"land_area" integer,
	"city" text NOT NULL,
	"neighborhood" text NOT NULL,
	"bedrooms" integer DEFAULT 0 NOT NULL,
	"bathrooms" integer DEFAULT 0 NOT NULL,
	"condition" text NOT NULL,
	"features" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"owner_name" text NOT NULL,
	"owner_phone" text NOT NULL,
	"owner_email" text NOT NULL,
	"preferred_contact_time" text,
	"comments" text,
	"status" text DEFAULT 'pending' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "properties" (
	"id" text PRIMARY KEY NOT NULL,
	"reference" text NOT NULL,
	"title" jsonb NOT NULL,
	"description" jsonb NOT NULL,
	"transaction" text NOT NULL,
	"type" text NOT NULL,
	"price" bigint NOT NULL,
	"price_period" text,
	"surface" integer NOT NULL,
	"land_area" integer,
	"bedrooms" integer DEFAULT 0 NOT NULL,
	"bathrooms" integer DEFAULT 0 NOT NULL,
	"floors" integer,
	"year_built" integer,
	"neighborhood" text NOT NULL,
	"city" text NOT NULL,
	"address" text,
	"coordinates" jsonb,
	"features" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"photos" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"is_exclusive" boolean DEFAULT false NOT NULL,
	"is_featured" boolean DEFAULT false NOT NULL,
	"is_new" boolean DEFAULT false NOT NULL,
	"status" text DEFAULT 'available' NOT NULL,
	"virtual_tour_url" text,
	"is_demo" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "properties_reference_unique" UNIQUE("reference")
);
--> statement-breakpoint
CREATE TABLE "property_inquiries" (
	"id" text PRIMARY KEY NOT NULL,
	"property_id" text NOT NULL,
	"property_reference" text NOT NULL,
	"property_title" text NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text NOT NULL,
	"message" text NOT NULL,
	"visit_requested" boolean DEFAULT true NOT NULL,
	"preferred_date" text,
	"status" text DEFAULT 'new' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "site_settings" (
	"id" text PRIMARY KEY NOT NULL,
	"settings" jsonb NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
