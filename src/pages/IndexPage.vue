<template>
  <q-page
    class="page row column justify-center overflow-hidden-x overflow-hidden-y"
  >
    <div class="page__dartboard">
      <img src="~assets/images/dartboard.png" alt="DartBoard" />
    </div>
    <div class="page__dart page__dart_red">
      <img src="~assets/images/red-dart-decor.png" alt="Red dart" />
    </div>
    <div class="page__dart page__dart_blue">
      <img src="~assets/images/blue-dart-decor.png" alt="Blue dart" />
    </div>
    <AppBalance class="page__balance text-right" />
    <div class="page__buttons">
      <q-btn
        class="button full-width"
        color="button-background-color"
        label="Start"
        size="2rem"
        padding="0.1875em 1.65625em"
        :to="{ name: 'game' }"
      />
      <q-btn
        class="button full-width"
        color="button-background-color"
        label="Skins"
        size="2rem"
        padding="0.1875em 1.65625em"
        :to="{ name: 'skins' }"
      />
      <q-btn
        class="button full-width"
        color="button-background-color"
        label="Achievements"
        size="2rem"
        padding="0.1875em 1.65625em"
        :to="{ name: 'achievements' }"
      />
    </div>
  </q-page>
</template>

<script lang="ts" setup>
import AppBalance from 'components/AppBalance'
</script>

<style lang="sass" scoped>
.page
  padding: 0 15px
  position: relative

.page__balance
  margin-bottom: 29px

.button
  margin-bottom: 22px

  &:last-child
    margin-bottom: 0

.page__dartboard
  top: -420px

.page__dart
  position: absolute

.page__dart_red
  left: 0
  bottom: -50px

.page__dart_blue
  right: 0
  bottom: -20px
</style>
