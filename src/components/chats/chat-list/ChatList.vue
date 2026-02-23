<script lang="ts" src="./ChatList.ts" />

<template>
  <ul class="chat-list">
    <li
      v-for="chat in chats"
      :key="chat.id"
      class="chat-list-item"
      :class="{ 'chat-list-item--active': activeChatId === chat.id }"
      @click="emitSelectChat(chat.id)"
    >
      <img :src="chat.avatar" :alt="chat.name" class="chat-list-item__avatar" />
      <div class="chat-list-item__body">
        <div class="chat-list-item__title-row">
          <p class="chat-list-item__name">{{ chat.name }}</p>
          <span class="chat-list-item__time">{{ formatTime(chat.lastMessageAt) }}</span>
        </div>
        <div class="chat-list-item__meta">
          <span
            class="chat-list-item__status"
            :class="{
              'chat-list-item__status--online': chat.status === 'online',
              'chat-list-item__status--offline': chat.status === 'offline',
            }"
          />
          <p class="chat-list-item__message">{{ chat.lastMessage }}</p>
        </div>
      </div>
    </li>
  </ul>
</template>

<style scoped lang="scss">
@import './ChatList.scss';
</style>
