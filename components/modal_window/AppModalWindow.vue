<script>
import { defineComponent } from 'vue'
import AppButtonClose from '../ui/AppButtonClose.vue';

export default defineComponent({
  components: { AppButtonClose },
    props: {
        isModalOpen: {
            type: Boolean,
            required: true
        },
        currentMaxWidth: {
            type: Number,
            required: true
        },
        currentWidth: {
            type: Number,
            required: true
        },
        currentMaxHeight: {
            type: Number,
            required: true
        },
        currentPadding: {
            type: Number,
            required: true
        }
    },
    emits: ['close'],
    setup(props, { emit }) {
        const handModal = () => {
            emit('close');
        }

        return {
            handModal
        }
    },
})
</script>

<template>
    <div class="app-modal" @click="handModal">
            <div class="app-modal__content" @click.stop :style="`max-width: ${currentMaxWidth}px; width: ${currentWidth}%; max-height: ${currentMaxHeight}%; padding: ${currentPadding}px;`">
                <app-button-close @close="handModal"/>
                <slot></slot>

            </div>
        </div>
</template>

<style scoped>
.app-modal {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 20px;
    backdrop-filter: blur(10px);
}

.app-modal__content {
    background: var(--background-color-secondary);
    border-radius: 24px;
    overflow: auto;
    position: relative;
    scrollbar-width: none;
    animation: modalAppear 0.3s ease;
}

@keyframes modalAppear {
    from {
        opacity: 0;
        transform: scale(0.9);
    }
    to {
        opacity: 1;
        transform: scale(1);
    }
}





</style>