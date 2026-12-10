<script setup>
const props = defineProps(["account"]);
import { ref } from "vue";

const draft = ref({
  platform: props.account.platform,
  name: props.account.name,
  followers: props.account.followers,
  video_count: props.account.video_count,
  views: props.account.views
});

const saving = ref(false);
const error = ref("");

const emit = defineEmits(["add", "saved", "cancel"]);

async function submit() {
  saving.value = true;
  error.value = "";
  try {
    const response = await fetch("/api/accounts/" + props.account.id, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(draft.value),
    });
    const data = await response.json();
    if (!response.ok) {
      error.value = data.error;
    } else {
      emit("saved");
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

    <label>Platform
      <select v-model="draft.platform" required>
        <option>YouTube</option>
        <option>TikTok</option>
        <option>Instagram</option>
      </select>
    </label>

    <label>Name <input v-model="draft.name" required /></label>

    <label>Followers <input type="number"  v-model.number="draft.followers" min="0" required /></label>

    <label>Video Count <input type="number" v-model.number="draft.video_count" min="0" /></label>

    <label>Views <input type="number" v-model.number="draft.views" min="0" /></label>

    <p v-if="error" class="error">{{ error }}</p>

    <div class="actions">
      <button :disabled="saving">{{ saving ? "Saving..." : "Save" }}</button>
      <button type="button" @click="emit('cancel')">Cancel</button>
    </div>
  </form>
  </template>
  <style scoped>
  
form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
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

label:has(input[type="checkbox"]) {
  flex-direction: row;
  align-items: center;
  gap: 0.4rem;
}

label input,
label select {
  font-weight: normal;
}

p {
  margin: 0;
}

.actions {
  display: flex;
  gap: 0.4rem;
}
</style>