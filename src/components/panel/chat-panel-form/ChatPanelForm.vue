<script lang="ts" src="./ChatPanelForm.ts" />

<template>
  <footer class="chat-panel__footer">
    <div
      ref="inputRef"
      class="chat-panel__input"
      :class="{ 'chat-panel__input--empty': isInputEmpty }"
      contenteditable="true"
      data-placeholder="Сообщение..."
      @input="handleInput"
      @keydown="handleKeydown"
    />
    <button class="chat-panel__send" :disabled="isSendDisabled" @click="emitSendMessage">
      <svg
        class="chat-panel__send-icon"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M21.6 3.2C21.3 2.9 20.8 2.8 20.3 3L3.7 10.1C3.2 10.3 2.9 10.8 3 11.3C3.1 11.8 3.5 12.2 4 12.3L10.8 13.8L12.3 20.6C12.4 21.1 12.8 21.5 13.3 21.6H13.4C13.9 21.6 14.3 21.3 14.6 20.8L21.8 4.5C22 4 21.9 3.5 21.6 3.2ZM14 18L12.8 12.6C12.7 12.2 12.4 11.9 12 11.8L6.6 10.6L18.9 5.3L14 18Z"
          fill="currentColor"
        />
      </svg>
    </button>
  </footer>
</template>

<style scoped lang="scss">
@import './ChatPanelForm.scss';
</style>
