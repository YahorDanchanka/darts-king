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
    <h1 class="page__title title title_h1">Achievements</h1>
    <BaseSection class="page__achievements">
      <table class="full-width" style="margin-bottom: 18px">
        <thead>
          <tr style="border-bottom: 0">
            <td></td>
            <td class="text-center"><em>Prize</em></td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <em>Get into the top ten</em>
            </td>
            <td class="text-center">
              <img src="~assets/images/achievement-dart.png" alt="Dart" />
            </td>
          </tr>
          <tr>
            <td>
              <em>Miss 5 times</em>
            </td>
            <td class="text-center">
              <BaseBalance>100</BaseBalance>
            </td>
          </tr>
          <tr>
            <td>
              <em>Earn 2000 points</em>
            </td>
            <td class="text-center">
              <BaseBalance>150</BaseBalance>
            </td>
          </tr>
          <tr>
            <td>
              <em>Buy a new skin</em>
            </td>
            <td class="text-center">
              <BaseBalance>150</BaseBalance>
            </td>
          </tr>
        </tbody>
      </table>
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

.page__achievements
  max-width: 330px
  margin: 0 auto

table
  border-collapse: collapse

tr
  border-bottom: 1px solid #555555

td
  padding: 5px 0
</style>
