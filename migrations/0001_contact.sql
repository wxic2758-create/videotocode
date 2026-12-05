CREATE TABLE shipsite_contact_messages(id TEXT PRIMARY KEY,email TEXT NOT NULL,message TEXT NOT NULL,created_at INTEGER NOT NULL);
CREATE TABLE contact_limits(bucket TEXT PRIMARY KEY,n INTEGER NOT NULL);
