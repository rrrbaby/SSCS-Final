<script setup>
defineProps({
  total: Number,
});
</script>

<template>
    <header>
        <h1>Content Manager</h1>
        <p>Accounts Linked: {{ total }}</p>
    </header>
</template>

<style scoped>
header {
  margin-bottom: 1.5rem;
}

h1 {
  font-size: 2rem;
}

p {
  margin: 0.25rem 0 0;
  color: var(--muted);
}</style>