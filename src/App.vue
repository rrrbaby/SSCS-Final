<script setup>
import { ref, computed } from "vue";
import AccountCard from "./components/AccountCard.vue";
import AppHeader from "./components/AppHeader.vue";
import NewAccountForm from "./components/NewAccountForm.vue";

const videos = ref([]);
const accounts = ref([]);
const loading = ref(false);
const error = ref("");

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

async function loadAccounts() {
  loading.value = true;
  error.value = "";
  try {
    const response = await fetch("/api/accounts");
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    videos.value = await response.json();
  } catch (err) {
    error.value = "Couldn't load accounts. Please try again.";
    console.log(err);
  }
  loading.value = false;
}

loadAccounts()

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

async function removeAccount(account) {
  if (!confirm("Delete " + account.name + "?")) {
    return;
  }
  const response = await fetch("/api/accounts/" + account.id, {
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
    <AppHeader :total="accounts.length" />
    <NewAccountForm @add="loadAccounts" />
    <AccountCard :accountData="accounts" />

    <p v-if="loading">Loading...</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <p v-else-if="accounts.length === 0">No accounts found.</p>
    <div v-else class="grid">
      <AccountCard
       v-for="account in Accounts"
        :key="account.id"
        :account-data="account"
        @remove="removeAccount(account)"
      />
    </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}
</style>
