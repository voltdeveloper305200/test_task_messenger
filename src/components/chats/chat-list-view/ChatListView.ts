import { defineComponent, type PropType } from 'vue'
import { ChatList } from '../chat-list'
import type { Chat } from '../../../types/chat'

export default defineComponent({
  name: 'ChatListView',
  components: {
    ChatList,
  },
  props: {
    chats: {
      type: Array as PropType<Chat[]>,
      default: () => [],
    },
    activeChatId: {
      type: Number as PropType<number | null>,
      default: null,
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
  },
  emits: ['selectChat'],
  setup(_, { emit }) {
    const emitSelectChat = (chatId: number): void => {
      emit('selectChat', chatId)
    }

    return {
      emitSelectChat,
    }
  },
})
