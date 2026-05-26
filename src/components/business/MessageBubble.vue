<template>
  <view class="msg-bubble" :class="[`msg-bubble--${isMine ? 'sent' : 'received'}`]">
    <image
      v-if="!isMine"
      :src="avatar"
      mode="aspectFill"
      class="msg-bubble__avatar"
    />

    <view class="msg-bubble__body">
      <view
        v-if="message.type === 'text'"
        class="msg-bubble__text"
        :class="{ 'msg-bubble__text--sent': isMine }"
      >
        {{ message.content }}
      </view>

      <image
        v-else-if="message.type === 'image'"
        :src="message.imageUrl"
        mode="aspectFill"
        class="msg-bubble__image"
        @click="previewImage"
      />

      <view
        v-else-if="message.type === 'product_card'"
        class="msg-bubble__product"
        @click="goToProduct"
      >
        <image :src="message.productCard?.image" mode="aspectFill" class="msg-bubble__product-img" />
        <view class="msg-bubble__product-info">
          <text class="msg-bubble__product-title">{{ message.productCard?.title }}</text>
          <text class="msg-bubble__product-price">¥{{ message.productCard?.price }}</text>
        </view>
      </view>

      <text class="msg-bubble__time">
        {{ formatChatTime(message.createdAt) }}
        <FaIcon v-if="isMine" icon="check" size="20rpx" color="var(--text-tertiary)" />
      </text>
    </view>
  </view>
</template>

<script setup lang="ts">
import type { Message } from '@/types'
import { formatChatTime } from '@/utils/format'

const props = defineProps<{ message: Message; isMine: boolean; avatar?: string }>()

function previewImage() {
  if (props.message.imageUrl) {
    uni.previewImage({ urls: [props.message.imageUrl] })
  }
}

function goToProduct() {
  if (props.message.productCard?.productId) {
    uni.navigateTo({ url: `/pages/product/detail?id=${props.message.productCard.productId}` })
  }
}
</script>

<style lang="scss" scoped>
.msg-bubble {
  display: flex;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
  max-width: 80%;

  &--sent {
    flex-direction: row-reverse;
    align-self: flex-end;
    margin-left: auto;
  }

  &--received {
    align-self: flex-start;
  }
}

.msg-bubble__avatar {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  flex-shrink: 0;
}

.msg-bubble__body {
  display: flex;
  flex-direction: column;
}

.msg-bubble__text {
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--radius-lg);
  font-size: var(--font-size-md);
  line-height: 1.6;
  word-break: break-all;

  &--sent {
    background: var(--accent);
    color: #fff;
    border-bottom-right-radius: var(--radius-sm);
  }
}

.msg-bubble--received .msg-bubble__text {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border-bottom-left-radius: var(--radius-sm);
}

.msg-bubble__image {
  width: 320rpx;
  height: 320rpx;
  border-radius: var(--radius-md);
}

.msg-bubble__product {
  display: flex;
  width: 400rpx;
  background: var(--bg-card);
  border: 1rpx solid var(--border-color);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.msg-bubble__product-img {
  width: 120rpx;
  height: 120rpx;
  flex-shrink: 0;
}

.msg-bubble__product-info {
  flex: 1;
  padding: var(--space-sm);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.msg-bubble__product-title {
  font-size: var(--font-size-sm);
  color: var(--text-primary);
  @include text-ellipsis;
}

.msg-bubble__product-price {
  font-family: var(--font-mono);
  font-size: var(--font-size-md);
  color: var(--accent-warm);
  font-weight: 600;
}

.msg-bubble__time {
  font-size: var(--font-size-xs);
  color: var(--text-tertiary);
  margin-top: var(--space-xs);
}
</style>
