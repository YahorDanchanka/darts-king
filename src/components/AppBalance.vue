<template>
  <div class="balance">
    {{ balance }}
    <img src="~assets/images/diamond.png" alt="Diamond" />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useStore } from 'stores/main'

const store = useStore()

const balance = computed(() => store.balance)
</script>

<style lang="sass" scoped>
.balance
  color: white
  font-size: 1.125rem
</style>
