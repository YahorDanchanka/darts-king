<template>
  <BaseBalance>
    {{ balance }}
  </BaseBalance>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useStore } from 'stores/main'
import BaseBalance from 'components/BaseBalance.vue'

const store = useStore()

const balance = computed(() => store.balance)
</script>
