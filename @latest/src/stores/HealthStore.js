import {defineStore} from "pinia"

export const useHealthStore = defineStore('health', {
    state: ()=> ({
        health: 0,
        maxHealth: 10
    }),
    getters: 
    {
        isAtMax() 
        {
            return this.health >= this.maxHealth;
        },
        isDead()
        {
            return this.health === 0;
        },
    },
    actions: {
        increment(){
            if(!this.isAtMax)
            this.health += 1
        },
        decrement(){
            if(this.health <= this.maxHealth)
                {
                    this.health -= 1
                }
            
        },
        setMaxHealth(newMaxHealth)
        {
            if(!this.isDead) return;
            this.maxHealth = Number(newMaxHealth);
        },
        reset()
        {
            this.health = 0;
            this.maxHealth = 10;
        }
    },
});