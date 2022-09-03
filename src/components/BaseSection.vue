<template>
  <div class="section">
    <slot />
  </div>
</template>

<style lang="sass" scoped>
.section
  padding: 8px 26px
  background-color: $button-background-color
  border-radius: 1.25em
  border: 1px solid white

:deep(.table)
  width: 100%

:deep(.table__header)
  font-weight: 400
  font-style: italic
</style>
