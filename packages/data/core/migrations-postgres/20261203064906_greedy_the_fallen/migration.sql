CREATE TABLE "geo_stat" (
	"id" serial PRIMARY KEY,
	"grain" varchar(16) NOT NULL,
	"period_key" varchar(32) NOT NULL,
	"dataset" varchar(64) DEFAULT 'all' NOT NULL,
	"tier" varchar(64) DEFAULT 'all' NOT NULL,
	"client" varchar(64) DEFAULT 'all' NOT NULL,
	"source" varchar(64) DEFAULT 'all' NOT NULL,
	"provider" varchar(128) DEFAULT 'all' NOT NULL,
	"model" varchar(256) DEFAULT 'all' NOT NULL,
	"country" char(2) NOT NULL,
	"continent" varchar(8) DEFAULT '' NOT NULL,
	"sessions" bigint DEFAULT 0 NOT NULL,
	"requests" bigint DEFAULT 0 NOT NULL,
	"unique_users" bigint DEFAULT 0 NOT NULL,
	"input_tokens" bigint DEFAULT 0 NOT NULL,
	"output_tokens" bigint DEFAULT 0 NOT NULL,
	"reasoning_tokens" bigint DEFAULT 0 NOT NULL,
	"cache_read_tokens" bigint DEFAULT 0 NOT NULL,
	"total_tokens" bigint DEFAULT 0 NOT NULL,
	"input_cost_microcents" bigint DEFAULT 0 NOT NULL,
	"output_cost_microcents" bigint DEFAULT 0 NOT NULL,
	"total_cost_microcents" bigint DEFAULT 0 NOT NULL,
	"avg_duration_ms" numeric(12,2),
	"p50_duration_ms" integer,
	"p95_duration_ms" integer,
	"avg_ttfb_ms" numeric(12,2),
	"p50_ttfb_ms" integer,
	"p95_ttfb_ms" integer,
	"avg_output_tps" numeric(12,4),
	"success_count" bigint DEFAULT 0 NOT NULL,
	"error_count" bigint DEFAULT 0 NOT NULL,
	"sample_count" bigint DEFAULT 0 NOT NULL,
	"market_share_tokens" numeric(10,6),
	"market_share_requests" numeric(10,6),
	"market_share_sessions" numeric(10,6),
	"rank_by_tokens" integer,
	"rank_by_requests" integer,
	"rank_by_sessions" integer,
	"rank_by_cost" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "model_retention" (
	"id" serial PRIMARY KEY,
	"cohort_date" char(10) NOT NULL,
	"dataset" varchar(64) DEFAULT 'all' NOT NULL,
	"tier" varchar(64) DEFAULT 'all' NOT NULL,
	"provider" varchar(128) NOT NULL,
	"model" varchar(256) NOT NULL,
	"eligible_users" bigint DEFAULT 0 NOT NULL,
	"retained_users" bigint DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "model_stat" (
	"id" serial PRIMARY KEY,
	"grain" varchar(16) NOT NULL,
	"period_key" varchar(32) NOT NULL,
	"dataset" varchar(64) DEFAULT 'all' NOT NULL,
	"tier" varchar(64) DEFAULT 'all' NOT NULL,
	"client" varchar(64) DEFAULT 'all' NOT NULL,
	"source" varchar(64) DEFAULT 'all' NOT NULL,
	"provider" varchar(128) NOT NULL,
	"model" varchar(256) NOT NULL,
	"provider_model" varchar(256) DEFAULT '' NOT NULL,
	"sessions" bigint DEFAULT 0 NOT NULL,
	"requests" bigint DEFAULT 0 NOT NULL,
	"unique_users" bigint DEFAULT 0 NOT NULL,
	"input_tokens" bigint DEFAULT 0 NOT NULL,
	"output_tokens" bigint DEFAULT 0 NOT NULL,
	"reasoning_tokens" bigint DEFAULT 0 NOT NULL,
	"cache_read_tokens" bigint DEFAULT 0 NOT NULL,
	"total_tokens" bigint DEFAULT 0 NOT NULL,
	"input_cost_microcents" bigint DEFAULT 0 NOT NULL,
	"output_cost_microcents" bigint DEFAULT 0 NOT NULL,
	"total_cost_microcents" bigint DEFAULT 0 NOT NULL,
	"avg_duration_ms" numeric(12,2),
	"p50_duration_ms" integer,
	"p95_duration_ms" integer,
	"avg_ttfb_ms" numeric(12,2),
	"p50_ttfb_ms" integer,
	"p95_ttfb_ms" integer,
	"avg_output_tps" numeric(12,4),
	"success_count" bigint DEFAULT 0 NOT NULL,
	"error_count" bigint DEFAULT 0 NOT NULL,
	"sample_count" bigint DEFAULT 0 NOT NULL,
	"rank_by_tokens" integer,
	"rank_by_requests" integer,
	"rank_by_cost" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "provider_stat" (
	"id" serial PRIMARY KEY,
	"grain" varchar(16) NOT NULL,
	"period_key" varchar(32) NOT NULL,
	"dataset" varchar(64) DEFAULT 'all' NOT NULL,
	"tier" varchar(64) DEFAULT 'all' NOT NULL,
	"client" varchar(64) DEFAULT 'all' NOT NULL,
	"source" varchar(64) DEFAULT 'all' NOT NULL,
	"provider" varchar(128) NOT NULL,
	"sessions" bigint DEFAULT 0 NOT NULL,
	"requests" bigint DEFAULT 0 NOT NULL,
	"unique_users" bigint DEFAULT 0 NOT NULL,
	"input_tokens" bigint DEFAULT 0 NOT NULL,
	"output_tokens" bigint DEFAULT 0 NOT NULL,
	"reasoning_tokens" bigint DEFAULT 0 NOT NULL,
	"cache_read_tokens" bigint DEFAULT 0 NOT NULL,
	"total_tokens" bigint DEFAULT 0 NOT NULL,
	"input_cost_microcents" bigint DEFAULT 0 NOT NULL,
	"output_cost_microcents" bigint DEFAULT 0 NOT NULL,
	"total_cost_microcents" bigint DEFAULT 0 NOT NULL,
	"avg_duration_ms" numeric(12,2),
	"p50_duration_ms" integer,
	"p95_duration_ms" integer,
	"avg_ttfb_ms" numeric(12,2),
	"p50_ttfb_ms" integer,
	"p95_ttfb_ms" integer,
	"avg_output_tps" numeric(12,4),
	"success_count" bigint DEFAULT 0 NOT NULL,
	"error_count" bigint DEFAULT 0 NOT NULL,
	"sample_count" bigint DEFAULT 0 NOT NULL,
	"market_share_tokens" numeric(10,6),
	"market_share_requests" numeric(10,6),
	"market_share_sessions" numeric(10,6),
	"rank_by_tokens" integer,
	"rank_by_requests" integer,
	"rank_by_sessions" integer,
	"rank_by_cost" integer,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX "uniq_country_period" ON "geo_stat" ("grain","period_key","dataset","tier","client","source","provider","model","country");--> statement-breakpoint
CREATE INDEX "idx_country_map_tokens" ON "geo_stat" ("grain","period_key","dataset","tier","total_tokens");--> statement-breakpoint
CREATE INDEX "idx_country_rank" ON "geo_stat" ("grain","period_key","dataset","tier","rank_by_tokens");--> statement-breakpoint
CREATE INDEX "idx_country" ON "geo_stat" ("country","grain","period_key");--> statement-breakpoint
CREATE INDEX "idx_continent" ON "geo_stat" ("continent","grain","period_key");--> statement-breakpoint
CREATE INDEX "idx_country_model" ON "geo_stat" ("model","country","grain","period_key");--> statement-breakpoint
CREATE INDEX "idx_country_model_range" ON "geo_stat" ("model","provider","grain","dataset","client","source","tier","period_key");--> statement-breakpoint
CREATE UNIQUE INDEX "uniq_model_retention_cohort" ON "model_retention" ("cohort_date","dataset","tier","provider","model");--> statement-breakpoint
CREATE INDEX "idx_model_retention_recent" ON "model_retention" ("dataset","tier","cohort_date");--> statement-breakpoint
CREATE INDEX "idx_model_retention_model" ON "model_retention" ("model","cohort_date");--> statement-breakpoint
CREATE UNIQUE INDEX "uniq_model_period" ON "model_stat" ("grain","period_key","dataset","tier","client","source","provider","model");--> statement-breakpoint
CREATE INDEX "idx_leaderboard_tokens" ON "model_stat" ("grain","period_key","dataset","tier","total_tokens");--> statement-breakpoint
CREATE INDEX "idx_model" ON "model_stat" ("model","grain","period_key");--> statement-breakpoint
CREATE UNIQUE INDEX "uniq_provider_period" ON "provider_stat" ("grain","period_key","dataset","tier","client","source","provider");--> statement-breakpoint
CREATE INDEX "idx_provider_leaderboard_tokens" ON "provider_stat" ("grain","period_key","dataset","tier","total_tokens");--> statement-breakpoint
CREATE INDEX "idx_provider_market_share" ON "provider_stat" ("grain","period_key","dataset","tier","market_share_tokens");--> statement-breakpoint
CREATE INDEX "idx_provider_rank" ON "provider_stat" ("grain","period_key","dataset","tier","rank_by_tokens");--> statement-breakpoint
CREATE INDEX "idx_provider" ON "provider_stat" ("provider","grain","period_key");