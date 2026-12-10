<script setup>
const props = defineProps(["account"]);
import { ref } from 'vue';
import VideoCard from './VideoCard.vue';
import NewVideoForm from './NewVideoForm.vue';
import EditAccountForm from './EditAccountForm.vue';

const emit = defineEmits(["remove", "update"])

const videos = ref([])
const loading = ref(false);
const error = ref("");
const editing = ref(false);

function saved() {
  editing.value = false;
  emit("update");
}

async function loadVideos() {
  loading.value = true;
  error.value = "";
  try {
    const response = await fetch("/api/" + props.account.id + "/videos");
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

async function removeVideo(video) {
  if (!confirm("Delete " + video.name + "?")) {
    return;
  }
  const response = await fetch("/api/videos/" + video.id, {
    method: "DELETE",
  });
  if (!response.ok) {
    const data = await response.json();
    alert(data.error);
    return;
  }
  loadVideos();
}


</script>


<template>
  <div class="card">
    <EditAccountForm
    v-if="editing"
    :account="account"
    @saved="saved"
    @cancel="editing = false"
  />
  <div v-else class="details">
    <p>{{ account.name}}</p>
    <p>Platform: {{ account.platform }}</p>
    <p>Followers: {{ account.followers}}</p>
    <p>Video Count: {{ account.video_count }}</p>
    <p>Views: {{ account.views }}</p>
  </div>
  <div class="actions">
    <button @click="editing = true">Edit</button>
    <button @click="emit('remove')">Delete</button>
  </div>
  <NewVideoForm :account ="account" @add="loadVideos" />
  <p v-if="loading">Loading...</p>
  <p v-else-if="error" class="error">{{ error }}</p>
  <p v-else-if="videos.length === 0">No videos found.</p>
  <div v-else class="grid">
    <VideoCard
      v-for="video in videos"
      :key="video.id"
      :video-data="video"
      @remove="removeVideo(video)"
    />
  </div>
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  background: darkred;
  border: 2px solid red;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.details {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 0.5rem;
}

.card h2 {
  font-size: 1.25rem;
}

.card p {
  margin: 0;
  color: var(--muted);
}

.actions {
  display: flex;
  gap: 0.4rem;
  margin-top: auto;
}

.card button {
  flex: 1;
  padding: 0.4rem 0.5rem;
  background: transparent;
  color: var(--primary);
}

.card button:hover {
  background: #e3f1ec;
}
</style>