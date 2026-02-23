<script lang="ts" src="./ChatListView.ts" />

<template>
  <aside class="chat-sidebar">
    <header class="chat-sidebar__header">Чаты</header>
    <div v-if="isLoading" class="chat-sidebar__placeholder">Загрузка...</div>
    <ChatList v-else :chats="chats" :active-chat-id="activeChatId" @selectChat="emitSelectChat" />
  </aside>
</template>

<style scoped lang="scss">
@import './ChatListView.scss';
</style>
