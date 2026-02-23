<script lang="ts" src="./MessengerView.ts" />

<template>
  <main class="messenger-page">
    <ChatListView
      v-if="showSidebar"
      class="messenger-page__sidebar"
      :chats="chatStore.chats"
      :active-chat-id="chatStore.activeChatId"
      :is-loading="chatStore.isLoading"
      @selectChat="handleSelectChat"
    />
    <ChatPanel
      v-if="showChatPanel"
      class="messenger-page__chat-panel"
      :chat="chatStore.activeChat"
      :messages="chatStore.activeMessages"
      @sendMessage="handleSendMessage"
      @exitChat="handleExitChat"
    />
  </main>
</template>

<style scoped lang="scss">
@import './MessengerView.scss';
</style>
