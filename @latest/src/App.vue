<script setup>
import Buttons from './components/buttons.vue';
import Reset from './components/reset.vue';
import maxHealthUpdate from './components/maxHealthUpdate.vue';
import { useHealthStore } from './stores/HealthStore';
import HealthDisplay from './components/healthDisplay.vue';

const store = useHealthStore();

</script>

<template>
  <h1>Health System Clicker</h1>
  <div id="monitor">
    <HealthDisplay />
    <Buttons />
    <maxHealthUpdate />
    <Reset />
  </div>
    <p id="message" v-if="store.isAtMax">AT MAX HEALTH</p>

</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Bitcount+Prop+Single:wght@100..900&display=swap');
body
{
  margin: 0;
  padding: 0;
  height: 100vh;
  background-image: url("/public/lifeline-heartbeat.gif");
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  color: lightgreen;

  font-family: "Bitcount Prop Single", system-ui;
  font-optical-sizing: auto;
  font-weight: 450;
  font-style: normal;
  font-variation-settings:
    "slnt" 0,
    "CRSV" 0.5,
    "ELSH" 0,
    "ELXP" 0;
    display: flex;
    justify-content: center; 
    align-items: center;   
    min-height: 100vh;
}
#monitor
{
  width: 75%;
  border: 17px solid grey;
  box-shadow: inset 0 0 5px darkgrey,
    0px 4px 6px rgba(150, 150, 150, 0.3),
    -4px 0px 6px rgba(150, 150, 150, 0.3);

    background-color: rgba(0, 0, 0, 0.9);
}
#message
{
  font-size: 2rem;
}
</style>
