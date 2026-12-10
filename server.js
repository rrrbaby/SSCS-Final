import express from "express";
import { DatabaseSync } from "node:sqlite";

const app = express();
const port = 3000;
const db = new DatabaseSync("content.db");
app.use(express.json());

function checkVideo (video) {
  if (!video.name?.trim()) {
    return {ok: false, message: "Name is required"}
   }

   const allPlatforms = ["YouTube", "Instagram", "TikTok"];
  if (!allPlatforms.includes(video.platform)) {
    return {ok: false, message:"Platform must be YouTube, Instagram or TikTok"}
  }

   else if (!Number.isInteger(video.views) || !Number.isInteger(video.likes) || !Number.isInteger(video.comment_count)) {
    return {ok: false, message:"Views, likes, and comment count must be integers" }
  };

  return {
    ok: true
   }
  }
   

function checkAccount (account) {

   const allPlatforms = ["YouTube", "Instagram", "TikTok"];
  if (!allPlatforms.includes(account.platform)) {
    return {ok: false, message:"Platform must be YouTube, Instagram or TikTok"};
  }

  else if (!account.name?.trim()) {
    return {ok: false, message:"Name is required"};
   }

   else if (!Number.isInteger(account.views) || !Number.isInteger(account.followers)) {
    return {ok: false, message:"Views and followers must be integers"};
   }
   
   return {ok: true, message:"Account data received successfully"}
}


app.get("/", (req, res) => {
  res.send("Hello from the server!");
});

app.get("/api/videos", (req, res) => {
  const videos = db.prepare("SELECT * FROM videos").all();
  res.json(videos);
});

app.get("/api/videos/:id", (req, res) => {
  const id = Number(req.params.id);
  console.log(id);
  
  const videos = db.prepare("SELECT * FROM videos WHERE id = ?").all(id);
  res.json(videos);
});

app.get("/api/:account_id/videos", (req, res) => {
  const id = Number(req.params.account_id);
  console.log(id);
  const videos = db.prepare("SELECT * FROM videos WHERE account_id = ?").all(id);
  res.json(videos);
});


app.get("/api/accounts", (req, res) => {
  const accounts = db.prepare("SELECT * FROM accounts").all();
  res.json(accounts);
})

app.get("/api/accounts/:account_id", (req, res) => {
  const id = Number(req.params.account_id)
  const accounts = db.prepare("SELECT * FROM accounts WHERE id = ?").all(id);
  res.json(accounts);
})

app.post("/api/videos/:account_id", (req, res) => {
  console.log("videos starting");
  
   const video = req.body;
   const check = checkVideo(video);
  if (!check.ok) {
    res.status(400).json({ error: check.message });
    return;
  }

   db.prepare(
    "INSERT INTO videos (name, platform, views, likes, comment_count, account_id) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(video.name, video.platform, video.views, video.likes, video.comment_count, Number(req.params.account_id));

  res.status(201).json({ message: "Added " + video.name + "." });
});

app.post("/api/accounts", (req, res) => {
  console.log("accounts starting");
  
   const account = req.body;
   const check = checkAccount(account);
   if (!check) {
    res.status(400).json({ error: check.message});
    return;
  }

   db.prepare(
    "INSERT INTO accounts (platform, name, followers, video_count, views) VALUES (?, ?, ?, ?, ?)"
  ).run(account.platform, account.name, account.followers, account.video_count, account.views);

  res.status(201).json({ message: "Added " + account.name + "." });
});

app.patch("/api/accounts/:id", (req, res) => {
  const id = Number(req.params.id);
  const account = db.prepare("SELECT * FROM accounts WHERE id = ?").get(id);
  if (!account) {
    res.status(404).json({ error: "Account not found" });
    return;
  }

  if (req.body.name !== undefined) {
    account.name = req.body.name;
  }
  if (req.body.platform !== undefined) {
    account.platform = req.body.platform;
  }
  if (req.body.followers !== undefined) {
    account.followers = req.body.followers;
  }
  if (req.body.video_count !== undefined) {
    account.video_count = req.body.video_count;
  }
  if (req.body.views !== undefined) {
    account.views = req.body.views;
  }

  db.prepare(
    "UPDATE accounts SET name = ?, platform = ?, followers = ?, video_count = ?, views = ? WHERE id = ?"
  ).run(account.name, account.platform, account.followers, account.video_count, account.views, id);

  const saved = db.prepare("SELECT * FROM accounts WHERE id = ?").get(id);
  res.json(saved);

  
});

app.delete("/api/videos/:id", (req, res)  => {
  const id = Number(req.params.id);
  console.log(id);
  const videos = db.prepare("DELETE FROM videos WHERE id = ?").all(id);
  res.status(204).end();
})

app.delete("/api/accounts/:id", (req, res)  => {
  const id = Number(req.params.id);
  const videos = db.prepare("DELETE FROM videos WHERE account_id = ?").all(id)
  console.log(id);
  const accounts = db.prepare("DELETE FROM accounts WHERE id = ?").all(id);
  res.status(204).end();
})


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});