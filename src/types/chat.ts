export type UserStatus = 'online' | 'offline'
export type MessageDirection = 'incoming' | 'outgoing'

export interface Chat {
  id: number
  name: string
  username: string
  avatar: string
  status: UserStatus
  lastMessage: string
  lastMessageAt: number | null
}

export interface Message {
  id: string
  chatId: number
  text: string
  createdAt: number
  direction: MessageDirection
}

export interface SavedChatState {
  chats: Chat[]
  messagesByChat: Record<number, Message[]>
  activeChatId: number | null
}

export interface ApiUser {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
}
