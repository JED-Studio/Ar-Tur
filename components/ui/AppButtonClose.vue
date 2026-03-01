<script>
    import { defineComponent } from 'vue'

    export default defineComponent({
        emits: ['close'],
        setup(_,{ emit }) {
            const closeModal = () => {
            emit('close');
        }

        return {
            closeModal
        }
        }
    })
</script>
<template>
     <button class="close-btn" @click="closeModal" aria-label="Закрыть">×</button>
</template>

<style scoped>

.close-btn {
  position: absolute;
  top: 20px;
  right: 20px;
  background: var(--background-color-secondary);
  border: 1px solid var(--card-border-color);
  border-radius: 12px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--text-color-secondary);
  font-size: 24px;
  cursor: pointer;
  z-index: 2;
  transition: all 0.2s ease;
}

.close-btn:hover {
  background: var(--background-color-tertiary);
  color: var(--nav-item-hover-color); 
  border-color: var(--card-border-hover-color);
}

</style>