import { defineComponent, type PropType } from 'vue'
import type { Chat } from '../../../types/chat'

export default defineComponent({
  name: 'ChatList',
  props: {
    chats: {
      type: Array as PropType<Chat[]>,
      default: () => [],
    },
    activeChatId: {
      type: Number as PropType<number | null>,
      default: null,
    },
  },
  emits: ['selectChat'],
  setup(_, { emit }) {
    const emitSelectChat = (chatId: number): void => {
      emit('selectChat', chatId)
    }

    const formatTime = (timestamp: number | null): string => {
      if (!timestamp) {
        return ''
      }
      return new Date(timestamp).toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
      })
    }

    return {
      emitSelectChat,
      formatTime,
    }
  },
})
