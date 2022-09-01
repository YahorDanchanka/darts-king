<template>
  <div class="progress">
    <div ref="pointer" class="progress__pointer"></div>
  </div>
</template>

<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue'
import { useIndeterminate } from 'src/composables/useIndeterminate'

const props = defineProps<{ modelValue: number; isRunning: boolean }>()
const emit = defineEmits(['update:modelValue'])

const pointer = ref<HTMLElement>()
const { position } = useIndeterminate(0, 100, props.modelValue, 10)

function updatePosition(): void {
  if (!pointer.value || !props.isRunning) return
  pointer.value.style.left = position.value + '%'
  emit('update:modelValue', position.value)
}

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
