CREATE TABLE IF NOT EXISTS contact_messages(id INTEGER PRIMARY KEY,email TEXT NOT NULL,message TEXT NOT NULL,source TEXT NOT NULL,created INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS contact_source_time ON contact_messages(source,created);
