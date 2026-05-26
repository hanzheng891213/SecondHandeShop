<!--
  FaIcon - Font Awesome 图标组件
  用法: <FaIcon icon="house" solid /> 或 <FaIcon icon="heart" regular />
-->
<template>
  <text
    class="fa-icon"
    :class="[`fa-${family}`, `fa-${icon}`]"
    :style="iconStyle"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  icon: string
  solid?: boolean
  regular?: boolean
  brands?: boolean
  size?: string
  color?: string
  spin?: boolean
}>(), {
  solid: true
})

const family = computed(() => {
  if (props.brands) return 'brands'
  if (props.regular) return 'regular'
  return 'solid'
})

const iconStyle = computed(() => ({
  fontSize: props.size || 'inherit',
  color: props.color || 'inherit',
  ...(props.spin ? { animation: 'fa-spin 1s linear infinite' } : {})
}))
</script>

<style scoped>
.fa-icon {
  display: inline-block;
  vertical-align: middle;
}
</style>
