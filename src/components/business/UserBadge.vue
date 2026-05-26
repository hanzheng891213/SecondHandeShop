<template>
  <view class="user-badge" :class="`user-badge--${type}`">
    <FaIcon :icon="icon" size="20rpx" />
    <text class="user-badge__label">{{ label }}</text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { UserProfile } from '@/types'

const props = defineProps<{
  user?: Partial<UserProfile>
  type?: 'verified' | 'credit_elite' | 'new_user'
}>()

const config = computed(() => {
  if (props.type === 'verified' || props.user?.verified) {
    return { icon: 'circle-check', label: '已认证' }
  }
  if (props.type === 'credit_elite' || (props.user && props.user.creditScore >= 200)) {
    return { icon: 'crown', label: '信用达人' }
  }
  return { icon: 'seedling', label: '新同学' }
})

const icon = computed(() => config.value.icon)
const label = computed(() => config.value.label)
</script>

<style lang="scss" scoped>
.user-badge {
  display: inline-flex;
  align-items: center;
  gap: 4rpx;
  padding: 2rpx 12rpx;
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);

  &--verified {
    background: var(--trust-gold-bg);
    color: var(--trust-gold);
  }

  &--credit_elite {
    background: var(--accent-glow);
    color: var(--accent-dim);
  }

  &--new_user {
    background: var(--bg-secondary);
    color: var(--text-tertiary);
  }
}
</style>
