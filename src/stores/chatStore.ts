import { defineStore } from 'pinia'
import { fetchUsers } from '../services/mockApi'
import { scheduleAutoReply } from '../services/mockSocket'
import type { Chat, Message, SavedChatState } from '../types/chat'
import { generateInitialMessages, randomStatus } from '../utils/chat'

const STORAGE_KEY = 'messenger_state_v1'
const AUTO_REPLY_TEXT = 'Спасибо за сообщение!)'

interface ChatState {
  chats: Chat[]
  messagesByChat: Record<number, Message[]>
  activeChatId: number | null
  isLoading: boolean
  initialized: boolean
}

export const useChatStore = defineStore('chat', {
  state: (): ChatState => ({
    chats: [],
    messagesByChat: {},
    activeChatId: null,
    isLoading: false,
    initialized: false,
  }),

  getters: {
    activeChat: (state): Chat | null => {
      if (state.activeChatId === null) return null
      return state.chats.find((chat) => chat.id === state.activeChatId) ?? null
    },

    activeMessages: (state): Message[] => {
      if (state.activeChatId === null) return []
      return state.messagesByChat[state.activeChatId] ?? []
    },
  },

  actions: {
    async initialize(): Promise<void> {
      if (this.initialized) return

      this.isLoading = true

      const saved = this.loadFromStorage()
      const remoteUsers = (await fetchUsers(5)) ?? []
      this.chats = remoteUsers.map((user, index) => {
        const savedChat = saved?.chats.find((chat) => chat.id === user.id)
        return {
          id: user.id,
          name: user.name,
          username: user.username,
          avatar: `https://i.pravatar.cc/120?img=${index + 10}`,
          status: savedChat?.status ?? randomStatus(),
          lastMessage: savedChat?.lastMessage ?? 'Начните диалог',
          lastMessageAt: savedChat?.lastMessageAt ?? null,
        }
      })

      for (const chat of this.chats) {
        const savedMessages = saved?.messagesByChat?.[chat.id]
        this.messagesByChat[chat.id] =
          savedMessages && savedMessages.length > 0
            ? savedMessages
            : generateInitialMessages(chat.id)

        const lastMessage = this.getLastMessage(chat.id)
        if (lastMessage) {
          chat.lastMessage = lastMessage.text
          chat.lastMessageAt = lastMessage.createdAt
        }
      }

      this.activeChatId =
        saved?.activeChatId && this.messagesByChat[saved.activeChatId]
          ? saved.activeChatId
          : (this.chats[0]?.id ?? null)

      this.initialized = true
      this.isLoading = false
      this.saveToStorage()
    },

    selectChat(chatId: number): void {
      this.activeChatId = chatId
      this.maybeToggleStatus(chatId)
      this.saveToStorage()
    },

    clearActiveChat(): void {
      this.activeChatId = null
      this.saveToStorage()
    },

    sendMessage(text: string): void {
      if (this.activeChatId === null) return

      const targetChatId = this.activeChatId
      const preparedText = text.trim()
      if (!preparedText) return

      this.addMessage(targetChatId, preparedText, 'outgoing')
      scheduleAutoReply(() => {
        this.addMessage(targetChatId, AUTO_REPLY_TEXT, 'incoming')
      })
    },

    addMessage(chatId: number, text: string, direction: Message['direction']): void {
      const message: Message = {
        id: crypto.randomUUID(),
        chatId,
        text,
        createdAt: Date.now(),
        direction,
      }

      if (!this.messagesByChat[chatId]) {
        this.messagesByChat[chatId] = []
      }

      this.messagesByChat[chatId].push(message)
      this.updateChatPreview(chatId, message)
      this.saveToStorage()
    },

    updateChatPreview(chatId: number, message: Message): void {
      const chat = this.chats.find((item) => item.id === chatId)
      if (!chat) return

      chat.lastMessage = message.text
      chat.lastMessageAt = message.createdAt
    },

    maybeToggleStatus(chatId: number): void {
      const chat = this.chats.find((item) => item.id === chatId)
      if (!chat) return

      const shouldToggle = Math.random() > 0.55
      if (!shouldToggle) return

      chat.status = chat.status === 'online' ? 'offline' : 'online'
    },

    getLastMessage(chatId: number): Message | null {
      const messages = this.messagesByChat[chatId]
      if (!messages || messages.length === 0) return null
      return messages[messages.length - 1]
    },

    saveToStorage(): void {
      const payload: SavedChatState = {
        chats: this.chats,
        messagesByChat: this.messagesByChat,
        activeChatId: this.activeChatId,
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
    },

    loadFromStorage(): SavedChatState | null {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return null

      try {
        return JSON.parse(raw) as SavedChatState
      } catch (error) {
        console.error('Failed to parse saved messenger state.', error)
        return null
      }
    },
  },
})
