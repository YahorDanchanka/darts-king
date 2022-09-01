import { onUnmounted, ref } from 'vue'

export function useIndeterminate(
  min: number = 0,
  max: number = 100,
  currentPosition: number = 0,
  delay: number = 10
) {
  const rightwardDirection = ref(true)
  const position = ref(currentPosition)

  const interval = setInterval(() => {
    if (position.value >= max) {
      rightwardDirection.value = false
    }

    if (position.value <= min) {
      rightwardDirection.value = true
    }

    if (rightwardDirection.value) {
      position.value++
    } else {
      position.value--
    }
  }, delay)

  onUnmounted(() => {
    clearInterval(interval)
  })

  return { rightwardDirection, position }
}
