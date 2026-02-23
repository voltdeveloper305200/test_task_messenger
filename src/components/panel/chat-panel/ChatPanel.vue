<script lang="ts" src="./ChatPanel.ts" />

<template>
  <section class="chat-panel">
    <template v-if="chat">
      <ChatPanelHeader :chat="chat" @exitChat="handleExitChat" />
      <ChatPanelMessages :messages="messages" :chatId="chat.id" />
      <ChatPanelForm v-model="draft" @sendMessage="handleSend" />
    </template>
    <div v-else class="chat-panel__empty">Выберите чат слева</div>
  </section>
</template>

<style scoped lang="scss">
@import './ChatPanel.scss';
</style>
