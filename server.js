import express from "express";
import axios, { isCancel, AxiosError } from 'axios';
import ytch from 'yt-channel-info'

const app = express();
const port = 3000;



app.get("/", (req, res) => {
  res.send("Hello from the server!");
});

app.post("/ytvideos", async (req, res) => {
   const name = req.body.name;
   const datePosted = "Date added to server:" + req.body.datePosted;
   const views = "Views as of date posted:" + req.body.views;
   const likes = req.body.likes;
   const commentCount = req.body.commentCount;


   const dateFormat = new Date(datePosted);
   if (!name?.trim() || !datePosted || isNaN(dateFormat.getTime())) {
    res.status(400).json({ error: "Name and date posted are required" });
    return;
   }

   else if (!Number.isInteger(views) || !Number.isInteger(likes) || !Number.isInteger(commentCount)) {
    res.status(400).json({ error: "Views, likes, and comment count must be integers" });
    return;
   }
   
   res.status(200).json({ message: "Video data received successfully" });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});