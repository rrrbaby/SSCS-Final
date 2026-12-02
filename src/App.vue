<script setup>
import { ref, computed } from "vue";
import YTAccountCard from "./components/YTAccountCard.vue/index.js";
import NewVideoForm from "./components/NewVideoForm.vue";
import VideoCard from "./components/VideoCard.vue";
import AppHeader from "./components/AppHeader.vue";

const ytHandle = "misconductgang";

async function fetchChannel(handle)
{
  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics,contentDetails&forHandle=@${handle}&key=AIzaSyAk0Ho-MN8aCRSzDiqJlF_O9dm9MM5y9Dk`,
);
    const data = await response.json();
    console.log(data);
    return data;
}

async function loadVideos() {
  loading.value = true;
  error.value = "";
  try {
    const response = await fetch("/api/videos");
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    videos.value = await response.json();
  } catch (err) {
    error.value = "Couldn't load videos. Please try again.";
    console.log(err);
  }
  loading.value = false;
}

loadVideos();



const yt = ref(null);
fetchChannel(ytHandle).then((data) => {
  yt.value = data;
});
</script>

<template>
    <app-header :total="yt ? 1 : 0" />
    <NewVideoForm: @add="loadVideos" />
    <YTAccountCard :accountData="yt" />
</template>

<style scoped></style>
