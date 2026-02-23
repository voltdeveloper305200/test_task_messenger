<script lang="ts" src="./ChatPanelHeader.ts" />

<template>
  <header class="chat-panel__header">
    <button type="button" class="chat-panel__back-button" @click="emitExitChat">
      <svg
        class="chat-panel__back-icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M15 6L9 12L15 18"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      </svg>
    </button>
    <div class="chat-panel__name-wrap">
      <h2 class="chat-panel__name">{{ chat.name }}</h2>
      <p class="chat-panel__status" :class="`chat-panel__status--${chat.status}`">
        {{ statusLabel }}
      </p>
    </div>
  </header>
</template>

<style scoped lang="scss">
@import './ChatPanelHeader.scss';
</style>
