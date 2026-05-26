<template>
  <view class="chat-page">
    <AppNavbar :title="chatTitle" show-back />

    <scroll-view class="chat-messages" scroll-y :scroll-top="scrollTop">
      <view v-if="hasMoreMessages" class="chat-loading">
        <AppLoading variant="spinner" text="加载更多..." />
      </view>

      <MessageBubble
        v-for="msg in messageStore.messages"
        :key="msg._id"
        :message="msg"
        :is-mine="msg.senderId === userStore.userId"
        :avatar="chatAvatar"
      />

      <view ref="bottomRef" />
    </scroll-view>

    <view class="chat-input-bar safe-bottom">
      <FaIcon icon="camera" size="40rpx" color="var(--text-secondary)" @click="chooseImage" />
      <input
        v-model="inputText"
        class="chat-input"
        placeholder="输入消息..."
        confirm-type="send"
        @confirm="sendMsg"
      />
      <AppButton variant="primary" size="sm" :disabled="!inputText.trim()" @click="sendMsg">
        <FaIcon icon="paper-plane" size="28rpx" color="#fff" />
      </AppButton>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useMessageStore } from '@/stores/message'
import { useUserStore } from '@/stores/user'

const messageStore = useMessageStore()
const userStore = useUserStore()

const inputText = ref('')
const chatTitle = ref('聊天')
const chatAvatar = ref('/static/images/default-avatar.png')
const conversationId = ref('')
const hasMoreMessages = ref(false)
const scrollTop = ref(0)

onMounted(() => {
  const pages = getCurrentPages()
  const current = pages[pages.length - 1] as { options: { id?: string } }
  conversationId.value = current.options?.id || ''
  if (conversationId.value) {
    messageStore.fetchMessages(conversationId.value, true)
  }
})

async function sendMsg() {
  const text = inputText.value.trim()
  if (!text || !conversationId.value) return
  await messageStore.sendMessage(conversationId.value, text)
  inputText.value = ''
  scrollToBottom()
}

function chooseImage() {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: async res => {
      await messageStore.sendMessage(conversationId.value, '[图片]', 'image', { imageUrl: res.tempFilePaths[0] })
      scrollToBottom()
    }
  })
}

function scrollToBottom() { scrollTop.value = 999999 }
</script>

<style lang="scss" scoped>
.chat-page {
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--bg-primary);
}

.chat-messages {
  flex: 1;
  padding: var(--space-lg);
}

.chat-input-bar {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  background: var(--bg-card);
  border-top: 1rpx solid var(--border-color);
}

.chat-input {
  flex: 1;
  height: 72rpx;
  padding: 0 var(--space-md);
  background: var(--bg-secondary);
  border-radius: var(--radius-full);
  font-size: var(--font-size-md);
}
</style>
