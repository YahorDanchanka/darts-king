<template>
  <q-page class="page overflow-hidden-x overflow-hidden-y">
    <div class="page__dartboard">
      <img src="~assets/images/dartboard.png" alt="DartBoard" />
    </div>
    <div
      class="row justify-between items-center"
      style="z-index: 1; position: relative"
    >
      <q-btn
        class="button"
        color="button-background-color"
        label="Back"
        size="0.875rem"
        padding="0.1875em 1.65625em"
        :to="{ name: 'menu' }"
      />
      <AppBalance />
    </div>
    <h1 class="page__title title title_h1">Skins</h1>
    <BaseSection class="page__skin" v-ripple>
      <div class="row items-center">
        <div class="col">
          <img src="~assets/images/skin1.png" alt="Skin" />
        </div>
        <div class="col text-center" style="font-size: 1.25rem">Select</div>
      </div>
    </BaseSection>
    <BaseSection class="page__skin" v-ripple>
      <div class="row items-center">
        <div class="col">
          <img src="~assets/images/skin2.png" alt="Skin" />
        </div>
        <div class="col">
          Achievement<br />
          <em>Get into the top ten</em>
        </div>
      </div>
    </BaseSection>
    <BaseSection class="page__skin" v-ripple>
      <div class="row items-center">
        <div class="col">
          <img src="~assets/images/skin3.png" alt="Skin" />
        </div>
        <div class="col text-center" style="font-size: 1.25rem">
          <BaseBalance>8000</BaseBalance>
        </div>
      </div>
    </BaseSection>
  </q-page>
</template>

<script lang="ts" setup>
import AppBalance from 'components/AppBalance'
import BaseSection from 'components/BaseSection.vue'
import BaseBalance from 'components/BaseBalance.vue'
</script>

<style lang="sass" scoped>
.page
  padding: 90px 15px 11px 15px
  position: relative

.page__balance
  margin-bottom: 29px

.button
  margin-bottom: 22px

  &:last-child
    margin-bottom: 0

.page__dartboard
  top: -480px

.page__dart
  position: absolute

.page__dart_red
  left: 0
  bottom: -50px

.page__dart_blue
  right: 0
  bottom: -20px

.page__skin
  max-width: 330px
  margin: 0 auto 26px auto
  cursor: pointer
  position: relative

  &:last-child
    margin-bottom: 0
</style>
