import express from "express";
import { DatabaseSync } from "node:sqlite";

const app = express();
const port = 3000;
const db = new DatabaseSync("content.db");
app.use(express.json());

function checkVideo (video) {
  if (!video.name?.trim()) {
    return "Name is required";
   }

   const allPlatforms = ["YouTube", "Instagram", "TikTok"];
  if (!allPlatforms.includes(video.platform)) {
    return "Platform must be YouTube, Instagram or TikTok";
  }

   else if (!Number.isInteger(video.views) || !Number.isInteger(video.likes) || !Number.isInteger(video.comment_count)) {
    return "Views, likes, and comment count must be integers" };

  return "Video data recieved successfully";
   }
   

// function checkAccount (account) {

//    const allPlatforms = ["YouTube", "Instagram", "TikTok"];
//   if (!allPlatforms.includes(account.platform)) {
//     return "Platform must be YouTube, Instagram or TikTok";
//   }

//   else if (!account.name?.trim()) {
//     res.status(400).json({ error: "Name is required" });
//     return;
//    }

//    else if (!Number.isInteger(account.views) || !Number.isInteger(account.followers)) {
//     return "Views and followers must be integers";
//    }
   
//    return "Account data received successfully"
// }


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
  const id = Number(req.params.id)
  const accounts = db.prepare("SELECT * FROM accounts WHERE id = ?").all(id);
  res.json(accounts);
})

app.post("/api/videos/:account_id", async (req, res) => {
  console.log("videos starting");
  
   const video = req.body;
   const problem = checkVideo(video);
  if (problem) {
    res.status(400).json({ error: problem });
    return;
  }

   db.prepare(
    "INSERT INTO videos (name, platform, views, likes, comment_count, account_id) VALUES (?, ?, ?, ?, ?, ?)"
  ).run(video.name, video.platform, video.views, video.likes, video.comment_count, Number(req.params.account_id));

  res.status(201).json({ message: "Added " + video.name + "." });
});

app.post("/api/accounts", async (req, res) => {
  console.log("accounts starting");
  
   const account = req.body;
  //  const problem = checkAccount(account);
  //  if (problem) {
  //   res.status(400).json({ error: problem });
  //   return;
  // }

   db.prepare(
    "INSERT INTO accounts (platform, name, followers, video_count, views) VALUES (?, ?, ?, ?, ?)"
  ).run(account.platform, account.name, account.followers, account.video_count, account.views);

  res.status(201).json({ message: "Added " + account.name + "." });
});


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});