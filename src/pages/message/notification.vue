<template>
  <view class="notification-page">
    <AppNavbar title="系统通知" show-back />

    <view v-if="notifications.length > 0">
      <view
        v-for="notif in notifications"
        :key="notif._id"
        class="notif-item"
        :class="{ 'notif-item--unread': !notif.isRead }"
      >
        <FaIcon :icon="typeIcon(notif.type)" size="36rpx" :color="typeColor(notif.type)" />
        <view class="notif-item__content">
          <text class="notif-item__title">{{ notif.title }}</text>
          <text class="notif-item__body">{{ notif.content }}</text>
          <text class="notif-item__time">{{ formatRelativeTime(notif.createdAt) }}</text>
        </view>
      </view>
    </view>

    <AppEmpty
      v-else
      icon="bell"
      title="暂无通知"
      description="当有新消息或交易提醒时会出现在这里"
    />
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { messageApi } from '@/api/message'
import { formatRelativeTime } from '@/utils/format'
import type { Notification } from '@/types'

const notifications = ref<Notification[]>([])

onMounted(async () => {
  try {
    const res = await messageApi.getNotifications()
    if (res.code === 0 && res.data) {
      notifications.value = res.data.list as Notification[]
    }
  } catch { /* empty */ }
})

function typeIcon(type: string): string {
  const icons: Record<string, string> = { system: 'circle-info', trade: 'handshake', community: 'comments', credit: 'star' }
  return icons[type] || 'circle'
}
function typeColor(type: string): string {
  const colors: Record<string, string> = { system: 'var(--accent)', trade: 'var(--accent-warm)', community: 'var(--accent)', credit: 'var(--trust-gold)' }
  return colors[type] || 'var(--text-tertiary)'
}
</script>

<style lang="scss" scoped>
.notification-page {
  background: var(--bg-primary);
  min-height: 100vh;
}

.notif-item {
  display: flex;
  gap: var(--space-md);
  padding: var(--space-lg);
  border-bottom: 1rpx solid var(--border-color);
  background: var(--bg-card);

  &--unread {
    background: var(--bg-secondary);
  }
}

.notif-item__content {
  flex: 1;
}

.notif-item__title {
  font-size: var(--font-size-md);
  font-weight: 500;
  color: var(--text-primary);
}

.notif-item__body {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  display: block;
  margin-top: var(--space-xs);
}

.notif-item__time {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  margin-top: var(--space-xs);
}
</style>
