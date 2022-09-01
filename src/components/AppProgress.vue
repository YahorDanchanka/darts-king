<template>
  <div class="progress">
    <div ref="pointer" class="progress__pointer"></div>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import { Indeterminate } from 'src/services/Indeterminate'

const props = defineProps<{ modelValue: number; isProgressRunning: boolean }>()
const emit = defineEmits(['update:modelValue'])

const pointer = ref<HTMLElement>()
const position = ref(props.modelValue)

const isProgressRunning = computed(() => props.isProgressRunning)

const positionIndeterminate = new Indeterminate((value: number) => {
  position.value = value
}, isProgressRunning.value)

function updatePosition(): void {
  if (!pointer.value) return

  pointer.value.style.left = position.value + '%'
  emit('update:modelValue', position.value)
}

watch(
  position,
  () => {
    updatePosition()
  },
  { immediate: true }
)

watch(isProgressRunning, (value) => {
  if (value) {
    positionIndeterminate.run()
  } else {
    positionIndeterminate.remove()
  }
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
