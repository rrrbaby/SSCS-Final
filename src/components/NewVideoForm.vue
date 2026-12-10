<script setup>
import { ref } from "vue";
const props = defineProps(["account"])

const newVideo = ref({
  name: "",
  platform: "YouTube",
  views: 0,
  likes: 0,
  comment_count: 0,
});

const saving = ref(false);
const error = ref("");
const message = ref("");

const emit = defineEmits(["add"]);

async function submit() {
  saving.value = true;
  error.value = "";
  message.value = "";
  try {
    console.log("submit starting");
    
    const response = await fetch("/api/videos/" + props.account.id, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newVideo.value),
    });
    const data = await response.json();
    if (!response.ok) {
      error.value = data.error;
    } else {
      emit("add");
      message.value = data.message;
      newVideo.value = { name: "", platform: "YouTube", views: 0, likes: 0, comment_count: 0 };
    }
  } catch (err) {
    error.value = "Couldn't reach the server. Please try again.";
    console.log(err);
  }
  saving.value = false;
}
</script>
<template>
<form @submit.prevent="submit">
<h3> Add Video:</h3>
    <label>Name <input v-model="newVideo.name" /></label>

    <label>Platform
      <select v-model="newVideo.platform">
        <option>YouTube</option>
        <option>TikTok</option>
        <option>Instagram</option>
      </select>
    </label>

    <label>Views <input type="number" v-model.number="newVideo.views" min="0" /></label>

    <label>Likes <input type="number" v-model.number="newVideo.likes" min="0" /></label>

    <label>Comment Count <input type="number" v-model.number="newVideo.comment_count" min="0" /></label>

    <button :disabled="saving">{{ saving ? "Adding..." : "Add" }}</button>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="message" class="message">{{ message }}</p>
  </form>
  </template>
  <style scoped>

form {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 1rem;
  padding: 1.25rem;
  background: #141414;
  border: 1px solid grey;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

label {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  font-size: 0.9rem;
  font-weight: 600;
}

label:has(input[type="checkbox"]) {
  flex-direction: row;
  align-items: center;
  gap: 0.4rem;
  padding-bottom: 0.5rem;
}

label input,
label select {
  font-weight: normal;
}

form p {
  flex-basis: 100%;
  margin: 0;
}

.message {
  color: var(--primary);
  font-weight: 600;
}

input[type="number"] {
  width: 5rem;
}
</style>