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
/* move .card and .card.adopted here from App.vue */
</style>