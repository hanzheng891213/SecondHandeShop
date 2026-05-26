import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { messageApi } from '@/api/message'
import type { Conversation, Message } from '@/types'

export const useMessageStore = defineStore('message', () => {
  const conversations = ref<Conversation[]>([])
  const messages = ref<Message[]>([])
  const activeConversationId = ref<string | null>(null)
  const loading = ref(false)
  const hasMoreMessages = ref(true)

  const unreadTotal = computed(() =>
    conversations.value.reduce((sum, c) => sum + c.unreadCount, 0)
  )

  async function fetchConversations() {
    const res = await messageApi.getConversations()
    if (res.code === 0 && res.data) {
      conversations.value = res.data
    }
  }

  async function fetchMessages(conversationId: string, reset = false) {
    if (loading.value) return
    loading.value = true
    activeConversationId.value = conversationId

    const page = reset ? 1 : Math.ceil(messages.value.length / 20) + 1
    try {
      const res = await messageApi.getMessages(conversationId, page)
      if (res.code === 0 && res.data) {
        if (reset) {
          messages.value = res.data.list
        } else {
          messages.value.unshift(...res.data.list)
        }
        hasMoreMessages.value = res.data.hasMore
      }
    } catch (err) {
      console.error('获取消息失败:', err)
    } finally {
      loading.value = false
    }
  }

  async function sendMessage(conversationId: string, content: string, type = 'text', extra?: Record<string, unknown>) {
    const res = await messageApi.sendMessage(conversationId, content, type, extra)
    if (res.code === 0 && res.data) {
      messages.value.push(res.data)
    }
  }

  async function markAsRead(conversationId: string) {
    await messageApi.markAsRead(conversationId)
    const conv = conversations.value.find(c => c._id === conversationId)
    if (conv) conv.unreadCount = 0
  }

  function addRealtimeMessage(msg: Message) {
    if (msg.conversationId === activeConversationId.value) {
      messages.value.push(msg)
    }
    // 更新会话列表
    const conv = conversations.value.find(c => c._id === msg.conversationId)
    if (conv) {
      conv.lastMessage = msg
      conv.updatedAt = msg.createdAt
      if (msg.conversationId !== activeConversationId.value) {
        conv.unreadCount++
      }
    }
  }

  return {
    conversations, messages, activeConversationId,
    loading, hasMoreMessages, unreadTotal,
    fetchConversations, fetchMessages, sendMessage,
    markAsRead, addRealtimeMessage
  }
})
