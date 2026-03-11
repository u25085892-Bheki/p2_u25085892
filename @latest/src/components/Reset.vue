<template>
    <div>
       <button @click="store.reset" >reset</button>     
    </div>

</template>

<script setup>
    import { useHealthStore } from '@/stores/HealthStore';
    const store = useHealthStore();
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Bitcount+Prop+Single:wght@100..900&display=swap');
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
    background-color: darkred;
    border: none;
    padding: 0.3rem 0.5rem;    
}
div
{
    display: flex;
    justify-content: flex-end;
    margin: 10px;
}
</style>