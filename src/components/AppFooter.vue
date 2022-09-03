<template>
  <footer class="footer">
    <AppProgress
      class="footer__progress"
      v-model="position"
      :is-progress-running="isProgressRunning"
    />
    <div class="footer__wrapper">
      <AppBalance class="footer__balance" />
      <q-btn
        ref="button"
        class="footer__button button"
        color="button-background-color"
        label="Go"
        size="1.5rem"
        padding="0.1875em 1.65625em"
        @click="onClick"
      />
      <AppNextDarts class="footer__next-darts" />
    </div>
  </footer>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import AppNextDarts from 'components/AppNextDarts.vue'
import AppBalance from 'components/AppBalance.vue'
import AppProgress from 'components/AppProgress.vue'

defineProps<{ isProgressRunning: boolean }>()
const emit = defineEmits(['throw'])

const button = ref()
const position = ref(50)

function onClick() {
  emit('throw', button.value, position.value)
}
</script>

<style lang="sass" scoped>
.footer__progress
  margin-bottom: 10px

.footer__wrapper
  display: flex
  justify-content: center
  align-items: center

.footer__button
  flex-grow: 1
  border-radius: 0.7291em

.footer__next-darts, .footer__balance
  width: 100px
  text-align: center
</style>
