<template>
  <q-page class="page row column justify-between overflow-hidden-x">
    <div class="page__wrapper">
      <header class="page__header">
        <q-btn
          class="button"
          color="button-background-color"
          label="Back"
          size="0.875rem"
          padding="0.1875em 1.65625em"
          :to="{ name: 'menu' }"
        />
      </header>
      <div ref="dartboard" class="dartboard">
        <div
          class="dartboard__line dartboard__line_horizontal"
          :style="{ bottom: `${horizontalLinePosition}%` }"
        ></div>
        <div
          class="dartboard__line dartboard__line_vertical"
          :style="{ left: `${verticalLinePosition}%` }"
        ></div>
        <img src="~assets/images/dartboard.png" alt="Dartboard" />
        <img
          ref="dart"
          class="dartboard__dart"
          src="~assets/images/red-dart.png"
          alt="Red dart"
        />
      </div>
    </div>
    <AppFooter
      :is-progress-running="isProgressRunning"
      @throw="startAnimation"
    />
  </q-page>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { GameAction } from 'src/types'
import AppFooter from 'components/AppFooter.vue'
import { Indeterminate } from 'src/services/Indeterminate'
import { useStore } from 'stores/main'

const store = useStore()

const dartboard = ref<HTMLElement>()
const dart = ref<HTMLElement>()
const horizontalLinePosition = ref(0)
const verticalLinePosition = ref(0)
const animationFrame = ref(-1)
const isProgressRunning = ref(false)

/** Расстояние от центра (чем меньше расстояние, тем лучше) */
const winRate = computed<number>(
  () =>
    Math.abs(verticalLinePosition.value - 50) +
    Math.abs(horizontalLinePosition.value - 50)
)

const horizontalLineIndeterminate = new Indeterminate((position: number) => {
  horizontalLinePosition.value = position
}, false)

const verticalLineIndeterminate = new Indeterminate((position: number) => {
  verticalLinePosition.value = position
})

function startAnimation() {
  animationFrame.value++

  if (animationFrame.value === 3) {
    animationFrame.value = GameAction.X
  }

  if (animationFrame.value < GameAction.FORCE) {
    if (animationFrame.value === GameAction.X) {
      verticalLineIndeterminate.remove()
      horizontalLineIndeterminate.run()
    }

    if (animationFrame.value === GameAction.Y) {
      horizontalLineIndeterminate.remove()
      isProgressRunning.value = true
    }

    return
  }

  if (!dart.value) return

  document.documentElement.style.setProperty(
    '--dart-position-x',
    verticalLinePosition.value + '%'
  )
  document.documentElement.style.setProperty(
    '--dart-position-y',
    horizontalLinePosition.value + '%'
  )
  dart.value!.classList.add('dartboard__dart_animated')
  isProgressRunning.value = false

  setTimeout(() => {
    /** Create a dart clone */
    const clonedDart = dart.value!.cloneNode() as HTMLElement
    clonedDart.classList.remove('dartboard__dart_animated')
    clonedDart.style.left = getComputedStyle(dart.value!).getPropertyValue(
      'left'
    )
    clonedDart.style.bottom = getComputedStyle(dart.value!).getPropertyValue(
      'bottom'
    )
    dartboard.value!.insertAdjacentElement('beforeend', clonedDart)

    resetAnimation()
  }, 500)
}

function resetAnimation() {
  store.balance += winRate.value === 0 ? 2000 : Math.round(2000 / winRate.value)
  verticalLineIndeterminate.run()
  dart.value?.classList.remove('dartboard__dart_animated')
}
</script>

<style lang="sass" scoped>
.page
  padding: 11px

.page__header
  margin-bottom: 27px

.dartboard
  max-width: 310px
  margin: 0 auto 72px auto
  position: relative
  line-height: 0
  align-self: flex-start

.dartboard__dart
  position: absolute
  left: 50%
  bottom: -15%
  margin-left: -70px
  margin-bottom: -161px
  z-index: 5

.dartboard__dart_animated
  animation: throwDart 0.5s ease 0s 1 normal forwards

.dartboard__line
  position: absolute
  background-color: rgba(190, 80, 120, 0.5)

.dartboard__line_horizontal
  width: 100%
  height: 3px
  bottom: 0

.dartboard__line_vertical
  width: 3px
  height: 100%
  left: 0

@keyframes throwDart
  40%
    transform: scale(1.4)

  to
    left: var(--dart-position-x)
    bottom: var(--dart-position-y)
</style>
