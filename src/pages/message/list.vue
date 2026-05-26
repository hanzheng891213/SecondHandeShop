<template>
  <view class="message-list-page">
    <AppNavbar title="消息" />

    <view v-if="!userStore.isLoggedIn" class="login-hint">
      <AppEmpty
        icon="shield-halved"
        title="请先登录"
        description="登录后查看消息"
        action-text="去登录"
        @action="goToLogin"
      />
    </view>

    <view v-else-if="conversations.length > 0">
      <ConversationItem
        v-for="conv in conversations"
        :key="conv._id"
        :conversation="conv"
        @click="goToChat(conv._id)"
      />
    </view>

    <AppEmpty
      v-else
      icon="comments"
      title="暂无消息"
      description="浏览商品时可以联系卖家"
    />

    <view v-if="userStore.isLoggedIn" class="notify-entry" @click="goToNotifications">
      <FaIcon icon="bell" size="36rpx" color="var(--accent)" />
      <text class="notify-entry__label">系统通知</text>
      <FaIcon icon="chevron-right" size="28rpx" color="var(--text-tertiary)" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useMessageStore } from '@/stores/message'
import { useUserStore } from '@/stores/user'
import type { Conversation } from '@/types'

const messageStore = useMessageStore()
const userStore = useUserStore()
const conversations = ref<Conversation[]>([])

onMounted(async () => {
  if (userStore.isLoggedIn) {
    await messageStore.fetchConversations()
    conversations.value = messageStore.conversations
  }
})

function goToChat(conversationId: string) {
  uni.navigateTo({ url: `/pages/message/chat?id=${conversationId}` })
}
function goToNotifications() { uni.navigateTo({ url: '/pages/message/notification' }) }
function goToLogin() { uni.navigateTo({ url: '/pages/user/auth' }) }
</script>

<style lang="scss" scoped>
.message-list-page {
  background: var(--bg-primary);
  min-height: 100vh;
}

.login-hint {
  padding-top: var(--space-3xl);
}

.notify-entry {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-lg);
  margin-top: var(--space-lg);
  border-top: 1rpx solid var(--border-color);
  background: var(--bg-card);
}

.notify-entry__label {
  flex: 1;
  font-size: var(--font-size-md);
  color: var(--text-primary);
}
</style>
