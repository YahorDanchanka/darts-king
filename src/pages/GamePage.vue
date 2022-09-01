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
          :style="{ top: `${horizontalLinePosition}%` }"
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
    <AppFooter @throw="startAnimation" />
  </q-page>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { randomInteger } from 'src/helpers'
import AppFooter from 'components/AppFooter.vue'

const dartboard = ref<HTMLElement>()
const dart = ref<HTMLElement>()
const horizontalLinePosition = ref(0)
const verticalLinePosition = ref(0)

function startAnimation(position: number) {
  if (!dart.value) return

  document.documentElement.style.setProperty(
    '--dart-position-x',
    randomInteger(0, 100) + '%'
  )
  document.documentElement.style.setProperty(
    '--dart-position-y',
    randomInteger(0, 100) + '%'
  )
  dart.value!.classList.add('dartboard__dart_animated')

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
  top: 0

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
