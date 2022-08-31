<template>
  <q-page class="page">
    <header class="page__header">
      <q-btn
        class="button"
        color="button-background-color"
        label="Back"
        size="0.875rem"
        padding="0.1875em 1.65625em"
        :to="{ name: 'game' }"
      />
    </header>
    <div class="dartboard">
      <img src="~assets/images/dartboard.png" alt="Dartboard" />
    </div>
    <div class="dart">
      <img src="~assets/images/red-dart.png" alt="Red dart" />
    </div>
  </q-page>
</template>

<style lang="sass" scoped>
.page
  padding: 11px

.page__header
  margin-bottom: 27px

.dartboard
  max-width: 310px
  margin: 0 auto 72px auto

.dart
  text-align: center
</style>
