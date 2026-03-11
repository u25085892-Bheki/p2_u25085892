<template>
<div id="update">
     <input type="number"  v-model="newMaxHealth" :disabled="!store.isDead" min="0" />
    <button @click="store.setMaxHealth(newMaxHealth)" :disabled="!store.isDead">set max health</button>   
</div>
</template>

<script setup>
    import { useHealthStore } from '@/stores/HealthStore';
    const store = useHealthStore();

    import {ref} from "vue";
    const newMaxHealth = ref(store.maxHealth);
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Bitcount+Prop+Single:wght@100..900&display=swap');
button, input
{
    border-radius: 0px;
    background-color: gray;
  font-family: "Bitcount Prop Single", system-ui;
  font-optical-sizing: auto;
  font-weight: 450;
  font-style: normal;
  font-variation-settings:
    "slnt" 0,
    "CRSV" 0.5,
    "ELSH" 0,
    "ELXP" 0;
}
input
{
    width: 20%;
}
#update
{
    display: flex;
    justify-content: space-evenly;
    margin: 10px;
    margin-bottom: 15px;
}
</style>