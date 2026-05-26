<template>
  <view class="app-empty">
    <FaIcon :icon="icon" size="96rpx" color="var(--text-tertiary)" />
    <text class="app-empty__title">{{ title }}</text>
    <text v-if="description" class="app-empty__desc">{{ description }}</text>
    <AppButton
      v-if="actionText"
      variant="ghost"
      size="sm"
      @click="emit('action')"
    >
      {{ actionText }}
    </AppButton>
  </view>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  icon?: string
  title?: string
  description?: string
  actionText?: string
}>(), {
  icon: 'envelope',
  title: '暂无内容'
})

const emit = defineEmits<{ action: [] }>()
</script>

<style lang="scss" scoped>
.app-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--space-3xl) var(--space-xl);
}

.app-empty__title {
  font-size: var(--font-size-lg);
  color: var(--text-secondary);
  margin-top: var(--space-lg);
  margin-bottom: var(--space-sm);
}

.app-empty__desc {
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
  margin-bottom: var(--space-lg);
  text-align: center;
}
</style>
