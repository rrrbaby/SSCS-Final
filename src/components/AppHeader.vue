<script setup>
defineProps({
  total: Number,
});
</script>

<template>
    <header>
        <h1>Content Manager</h1>
    </header>
    <p>Accounts Linked: {{ total }}</p>
</template>

<style scoped>
header {
  display: flex;
  justify-content: center;
  margin-bottom: .5rem;
}

h1 {
  font-size: 2rem;
}

p {
  display: flex;
  justify-content: center;
  margin-top: .5rem;
  color: var(--muted);
}</style>