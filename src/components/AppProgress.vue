<template>
  <div class="progress">
    <div ref="pointer" class="progress__pointer"></div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue'

const props = defineProps<{ modelValue: number }>()
const emit = defineEmits(['update:modelValue'])

const position = ref(props.modelValue)
const pointer = ref<HTMLElement>()

function updatePosition(): void {
  if (!pointer.value) return
  pointer.value.style.left = position.value + '%'
  emit('update:modelValue', position.value)
}

let right = true

setInterval(() => {
  if (position.value === 100) {
    right = false
  }

  if (position.value === 0) {
    right = true
  }

  if (right) {
    position.value++
  } else {
    position.value--
  }
}, 10)

onMounted(() => {
  updatePosition()
})

watch(position, () => {
  updatePosition()
})
</script>

<style lang="sass" scoped>
.progress
  position: relative
  width: 100%
  height: 12px
  background: linear-gradient(90deg, #FF0000 -1.38%, #385300 27.04%, #52FF00 51.71%, #AB7C00 77.41%, #FF0000 101.58%)
  border-radius: 5px

.progress__pointer
  position: absolute
  margin-top: -28px
  margin-left: -12px
  width: 24px
  border: 12px solid transparent
  border-top: 32px solid white
</style>
