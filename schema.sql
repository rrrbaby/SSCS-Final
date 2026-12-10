DROP TABLE IF EXISTS accounts;

CREATE TABLE accounts (
  id INTEGER PRIMARY KEY,
  platform TEXT NOT NULL,
  name TEXT NOT NULL,
  followers INTEGER,
  video_count INTEGER,
  views INTEGER
);

DROP TABLE IF EXISTS videos;

CREATE TABLE videos (
  id INTEGER PRIMARY KEY,
  account_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  platform TEXT NOT NULL,
  views INT,
  likes INT,
  comment_count INT
);