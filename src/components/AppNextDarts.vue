<template>
  <div class="next-darts">
    <img
      class="next-darts__item"
      alt="Dart"
      v-for="skin in skins"
      :key="skin.name"
      :src="skin.url"
    />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useSkinStore } from 'stores/skin'

const skinStore = useSkinStore()

const skins = computed(() => skinStore.skins)
</script>

<style lang="sass" scoped>
.next-darts
  line-height: 0

.next-darts__item
  width: 24px
  margin-left: -10px
  transform: rotate(180deg)

  &:first-child
    margin-left: 0
</style>
