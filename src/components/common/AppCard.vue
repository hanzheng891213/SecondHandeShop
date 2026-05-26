<!--
  AppCard - [front-skill: hover-effects.md] Top border gradient sweep on hover
-->
<template>
  <view class="app-card">
    <slot />
  </view>
</template>

<style lang="scss" scoped>
.app-card {
  position: relative;
  padding: var(--space-lg);
  background: var(--bg-card);
  border: 1rpx solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  transition: border-color var(--duration-normal) var(--ease-out),
              transform var(--duration-normal) var(--ease-out),
              box-shadow var(--duration-normal) var(--ease-out);

  /* [front-skill hover-effects] ::before gradient border sweep */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 2rpx;
    background: linear-gradient(
      to right,
      transparent,
      var(--accent-dim),
      transparent
    );
    transform: translateX(-100%);
    transition: transform 0.6s var(--ease-out);
  }

  &:active::before {
    transform: translateX(0);
  }

  &:active {
    border-color: var(--border-accent);
    transform: translateY(-2rpx);
    box-shadow: var(--shadow-card-hover);
  }
}
</style>
