<script setup>
defineProps({ videoData: Object });
const emit = defineEmits(["remove"])
</script>


<template>
    <div class="card">
        <p>{{ videoData.name }}</p>
        <p>Views: {{ videoData.views }}</p>
        <p>Likes: {{ videoData.likes }}</p>
        <p>Comments: {{ videoData.comment_count }}</p>
        <div class="actions">
            <button @click="emit('remove')">Delete</button>
        </div>
    </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  padding: 1.25rem;
  background: var(--surface);
  border: 1px solid var(--border);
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

.card .status {
  align-self: flex-start;
  padding: 0.1rem 0.6rem;
  border-radius: 999px;
  background: #e3f1ec;
  color: var(--primary);
  font-size: 0.85rem;
  font-weight: 600;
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