<template>
  <q-page class="page row column justify-between overflow-hidden-x">
    <div class="page__wrapper full-width">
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
          alt="Red dart"
          :src="skins[0].url"
        />
      </div>
    </div>
    <AppFooter
      :is-progress-running="isProgressRunning"
      @throw="startAnimation"
      class="full-width"
    />
    <vue-final-modal
      v-model="showModal"
      classes="modal-container"
      content-class="modal-content"
    >
      <BaseSection>
        <div class="section__title text-center">Game over</div>
        <table class="table text-center">
          <thead>
            <tr>
              <th class="table__header">Achievement</th>
              <th class="table__header">Get into the top ten</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Score</td>
              <td>{{ score }}</td>
            </tr>
            <tr>
              <td>Win</td>
              <td>
                + <BaseBalance>{{ balanceDifference }}</BaseBalance>
              </td>
            </tr>
          </tbody>
        </table>
        <div class="text-center" style="margin-bottom: 7px">
          <q-btn
            class="button"
            color="button-background-color"
            label="Next"
            size="1.5rem"
            padding="0.1875em 1.65625em"
            style="border-radius: 0.7291em; margin: 0 auto"
            @click="showModal = false"
          />
        </div>
      </BaseSection>
    </vue-final-modal>
  </q-page>
</template>

<script lang="ts" setup>
import { computed, ref, watch } from 'vue'
import { GameAction } from 'src/types'
import AppFooter from 'components/AppFooter.vue'
import { Indeterminate } from 'src/services/Indeterminate'
import { useStore } from 'stores/main'
import { VueFinalModal } from 'vue-final-modal'
import BaseSection from 'components/BaseSection.vue'
import BaseBalance from 'components/BaseBalance.vue'
import { useRouter } from 'vue-router'
import { QBtn } from 'quasar'
import { useSkinStore } from 'stores/skin'
import { useAchievementStore } from 'stores/achievement'

const store = useStore()
const skinStore = useSkinStore()
const achievementStore = useAchievementStore()
const router = useRouter()

const dartboard = ref<HTMLElement>(null)
const dart = ref<HTMLElement>()
const horizontalLinePosition = ref(0)
const verticalLinePosition = ref(0)
const animationFrame = ref(-1)
const isProgressRunning = ref(false)
const dartsCount = ref(0)
const showModal = ref(false)
const startedBalance = ref(store.balance)

/** Расстояние от центра (чем меньше расстояние, тем лучше) */
const winRate = computed<number>(
  () =>
    Math.abs(verticalLinePosition.value - 50) +
    Math.abs(horizontalLinePosition.value - 50)
)
const score = computed(() => store.score)
const balanceDifference = computed(() => store.balance - startedBalance.value)
const skins = computed(() => skinStore.skins)
const x = computed(() => (310 * verticalLinePosition.value) / 100)
const y = computed(() => (310 * horizontalLinePosition.value) / 100)
const isHit = computed(
  () => (x.value - 155) ** 2 + (y.value - 155) ** 2 <= getScoreZoneRadius() ** 2
)

const horizontalLineIndeterminate = new Indeterminate((position: number) => {
  horizontalLinePosition.value = position
}, false)

const verticalLineIndeterminate = new Indeterminate((position: number) => {
  verticalLinePosition.value = position
})

function startAnimation(button: QBtn) {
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

  button.$el.setAttribute('disabled', 'true')
  dartsCount.value++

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
  store.balance += winRate.value === 0 ? 200 : Math.round(200 / winRate.value)

  if (!isHit.value) {
    achievementStore.missCount++
  }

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
    button.$el.removeAttribute('disabled')
  }, 500)
}

function resetAnimation() {
  verticalLineIndeterminate.run()
  dart.value?.classList.remove('dartboard__dart_animated')

  if (dartsCount.value < 5) {
    dart.value?.setAttribute('src', skins.value[dartsCount.value].url)
  }

  showGameOverModal()
}

function showGameOverModal() {
  if (dartsCount.value === 5) {
    showModal.value = true
  }
}

/** Score zone - the zone where the hit counts */
function getScoreZoneRadius(): number {
  const size: number =
    parseInt(getComputedStyle(dartboard.value).getPropertyValue('width')) -
    31 * 2
  return size / 2
}

/** Set a score */
watch(balanceDifference, () => {
  if (balanceDifference.value > store.score) {
    store.score = balanceDifference.value
  }
})

/** Clear a game scene */
watch(showModal, () => {
  if (showModal.value === false) {
    router.push({ name: 'menu' })
  }
})
</script>

<style lang="sass" scoped>
.page
  padding: 11px

.page__header
  margin-bottom: 27px

.dartboard
  max-width: 310px
  width: 100%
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
  width: 154px
  height: 161px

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

:deep(.modal-container)
  display: flex
  justify-content: center
  align-items: center

:deep(.modal-content)
  max-width: 500px
  width: 100%
  padding: 15px

.section__title
  margin-bottom: 28px

.table
  margin-bottom: 14px

.table td
  font-size: 1.125rem
</style>
