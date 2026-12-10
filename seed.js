import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";

const db = new DatabaseSync("content.db");

const schema = readFileSync("schema.sql", "utf8");
db.exec(schema);

const insertAccount = db.prepare(
    "INSERT INTO accounts (platform, name, followers, video_count, views) VALUES (?, ?, ?, ?, ?)"
);

const insertVideo = db.prepare(
    "INSERT INTO videos (name, platform, views, likes, comment_count, account_id) VALUES (?, ?, ?, ?, ?, ?)"
)

const changes = insertAccount.run("YouTube", "Misconduct Productions", 1440, 81, 267912)

insertVideo.run("Kicked Out of the Friend Group", "YouTube", 12690, 972, 92, changes.lastInsertRowid)
insertVideo.run("DON'T SKIP THIS AD", "YouTube", 1331, 48, 14, changes.lastInsertRowid) 

console.log("Seeded content.");
