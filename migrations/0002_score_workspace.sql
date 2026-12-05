-- These records are read by the workspace, never issued by the converter.
CREATE TABLE IF NOT EXISTS accounts(id TEXT PRIMARY KEY,google_sub TEXT UNIQUE NOT NULL,email TEXT,stripe_customer_id TEXT UNIQUE);
CREATE TABLE IF NOT EXISTS sessions(token_hash TEXT PRIMARY KEY,account_id TEXT NOT NULL REFERENCES accounts(id),expires_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS plans(account_id TEXT PRIMARY KEY REFERENCES accounts(id),offer_id TEXT NOT NULL,subscription_id TEXT UNIQUE,status TEXT NOT NULL,anchor_at INTEGER NOT NULL,paid_from INTEGER NOT NULL,paid_until INTEGER NOT NULL,cancel_at_end INTEGER,version INTEGER);
CREATE TABLE IF NOT EXISTS tool_jobs(id TEXT PRIMARY KEY,account_id TEXT NOT NULL REFERENCES accounts(id),idem TEXT NOT NULL,mode TEXT NOT NULL,format TEXT NOT NULL,page_counts TEXT NOT NULL,pages INTEGER NOT NULL,window_start INTEGER NOT NULL,expires_at INTEGER NOT NULL,redeemed_at INTEGER,UNIQUE(account_id,idem));
CREATE INDEX IF NOT EXISTS jobs_quota ON tool_jobs(account_id,window_start);
