<script lang="ts" src="./ChatPanelMessages.ts" />

<template>
  <div ref="listRef" class="chat-panel__messages">
    <TransitionGroup name="message">
      <article
        v-for="message in messages"
        :key="message.id"
        class="message"
        :class="`message--${message.direction}`"
      >
        <p class="message__text">{{ message.text }}</p>
        <time class="message__time">{{ formatTime(message.createdAt) }}</time>
      </article>
    </TransitionGroup>
  </div>
</template>

<style scoped lang="scss">
@import './ChatPanelMessages.scss';
</style>
