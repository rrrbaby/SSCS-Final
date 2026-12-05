<script setup>
defineProps({ videoData: Object });
</script>


<template>
    <div class="card">
        <p>{{ videoData.name }}</p>
        <p>Date Posted: {{ videoData.datePosted }}</p>
        <p>Views: {{ videoData.views }}</p>
        <p>Likes: {{ videoData.likes }}</p>
        <p>Comments: {{ videoData.commentCount }}</p>
    </div>
</template>

<style scoped>
/* move .card and .card.adopted here from App.vue */
</style>