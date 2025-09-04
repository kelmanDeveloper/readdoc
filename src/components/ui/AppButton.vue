<template>
  <button 
    class="app-button"
    :class="[variant, { disabled: disabled }]"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot></slot>
  </button>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  variant: {
    type: String,
    default: 'primary', // primary, secondary, danger
    validator: (value) => ['primary', 'secondary', 'danger'].includes(value)
  },
  disabled: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['click']);

const handleClick = () => {
  if (!props.disabled) {
    emit('click');
  }
};
</script>

<style scoped>
.app-button {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  border: 1px solid;
  cursor: pointer;
  transition: all 0.2s ease;
  background: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 80px;
}

.app-button:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(0, 123, 255, 0.3);
}

/* Download button */
.app-button.primary {
  background: #007bff;
  border-color: #007bff;
  color: white;
}

.app-button.primary:hover:not(.disabled) {
  background: #0056b3;
  border-color: #0056b3;
}

/* Delete button */
.app-button.secondary {
  background: white;
  border-color: #dc3545;
  color: #dc3545;
}

.app-button.secondary:hover:not(.disabled) {
  background: #dc3545;
  color: white;
}

/* Disabled */
.app-button.disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.app-button.disabled:hover {
  background: inherit;
  border-color: inherit;
  color: inherit;
}
</style>