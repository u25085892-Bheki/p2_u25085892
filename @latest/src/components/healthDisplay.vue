<template>
  <div id="healthCounter">
    <p>{{ store.health }}</p>
  </div>
</template>

<script setup>
    import { useHealthStore } from '@/stores/HealthStore';
    const store = useHealthStore();
</script>

<style scoped>
    p
    {
        text-align: center;
        font-size: 4.5rem;
    }

</style>