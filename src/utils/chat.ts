import type { Message, UserStatus } from '../types/chat'

const randomBetween = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export const randomStatus = (): UserStatus => {
  return Math.random() > 0.5 ? 'online' : 'offline'
}

export const generateInitialMessages = (chatId: number): Message[] => {
  const messageCount = randomBetween(20, 30)
  const now = Date.now()
  const messages: Message[] = []

  for (let index = 0; index < messageCount; index += 1) {
    const direction: Message['direction'] = index % 2 === 0 ? 'incoming' : 'outgoing'
    const createdAt = now - (messageCount - index) * randomBetween(90_000, 420_000)
    messages.push({
      id: `${chatId}-${index}`,
      chatId,
      text:
        direction === 'incoming'
          ? `Входящее сообщение #${index + 1}`
          : `Исходящее сообщение #${index + 1}`,
      createdAt,
      direction,
    })
  }

  return messages
}
