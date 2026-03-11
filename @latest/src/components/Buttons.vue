<template>
<div id="btns">
    <button @click="store.increment" :disabled="store.isAtMax" id="healBtn">+1</button>
    <button @click="store.decrement" :disabled="store.health === 0" id="damageBtn">-1</button>
</div>
</template>

<script setup>
    import { useHealthStore } from '@/stores/HealthStore';
    const store = useHealthStore();
</script>

<style scoped>
    #healBtn:active 
    {
        background-color: green;
    }
    #damageBtn:active 
    {
        background-color: red;
    }
    
button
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
    padding: 1rem 2rem;
    font-size: 1.5rem;   
}
#btns
{
    display: flex;
    justify-content: space-evenly;
    margin-bottom: 15px;
}
</style>