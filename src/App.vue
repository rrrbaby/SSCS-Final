<script setup>
import { ref } from "vue";
import AccountCard from "./components/AccountCard.vue";
import AppHeader from "./components/AppHeader.vue";
import NewAccountForm from "./components/NewAccountForm.vue";
const accounts = ref([]);
const loading = ref(false);
const error = ref("");


async function loadAccounts() {
  loading.value = true;
  error.value = "";
  try {
    const response = await fetch("/api/accounts");
    if (!response.ok) {
      throw new Error("Request failed: " + response.status);
    }
    accounts.value = await response.json();
  } catch (err) {
    error.value = "Couldn't load accounts. Please try again.";
    console.log(err);
  }
  loading.value = false;
}

loadAccounts()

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
  loadAccounts();
}

</script>

<template>
    <AppHeader :total="accounts.length" />
    <NewAccountForm @add="loadAccounts" />

    <p v-if="loading">Loading...</p>
    <p v-else-if="error" class="error">{{ error }}</p>
    <p v-else-if="accounts.length === 0">No accounts found.</p>
    <div v-else class="grid">
      <AccountCard
       v-for="account in accounts"
        :key="account.id"
        :account="account"
        @remove="removeAccount(account)"
        @update="loadAccounts"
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
