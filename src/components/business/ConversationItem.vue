<template>
  <view class="conv-item" @click="emit('click')">
    <image
      :src="conversation.participantInfo?.[0]?.avatar || defaultAvatar"
      mode="aspectFill"
      class="conv-item__avatar"
    />
    <view class="conv-item__content">
      <view class="conv-item__top">
        <text class="conv-item__name">
          {{ conversation.participantInfo?.[0]?.nickname || '用户' }}
        </text>
        <text class="conv-item__time">
          {{ conversation.lastMessage ? formatChatTime(conversation.lastMessage.createdAt) : '' }}
        </text>
      </view>
      <view class="conv-item__bottom">
        <text class="conv-item__preview text-ellipsis">
          {{ conversation.lastMessage?.content || '暂无消息' }}
        </text>
        <view v-if="conversation.unreadCount > 0" class="conv-item__badge">
          {{ conversation.unreadCount > 99 ? '99+' : conversation.unreadCount }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { Conversation } from '@/types'
import { formatChatTime } from '@/utils/format'

defineProps<{ conversation: Conversation }>()
const emit = defineEmits<{ click: [] }>()
const defaultAvatar = '/static/images/default-avatar.png'
</script>

<style lang="scss" scoped>
.conv-item {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-md) var(--space-lg);
  border-bottom: 1rpx solid var(--border-color);
  background: var(--bg-card);

  &:active {
    background: var(--bg-secondary);
  }
}

.conv-item__avatar {
  width: 96rpx;
  height: 96rpx;
  border-radius: 50%;
  flex-shrink: 0;
}

.conv-item__content {
  flex: 1;
  min-width: 0;
}

.conv-item__top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-xs);
}

.conv-item__name {
  font-size: var(--font-size-md);
  font-weight: 500;
  color: var(--text-primary);
}

.conv-item__time {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
}

.conv-item__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.conv-item__preview {
  flex: 1;
  font-size: var(--font-size-sm);
  color: var(--text-tertiary);
}

.conv-item__badge {
  min-width: 36rpx;
  height: 36rpx;
  border-radius: 18rpx;
  background: var(--danger);
  color: #fff;
  font-size: var(--font-size-xs);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8rpx;
  animation: pulse 2s infinite;
}
</style>
