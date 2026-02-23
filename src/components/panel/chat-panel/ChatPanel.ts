import { defineComponent, onBeforeUnmount, onMounted, ref, type PropType } from 'vue'
import { ChatPanelHeader } from '../chat-panel-header'
import { ChatPanelForm } from '../chat-panel-form'
import { ChatPanelMessages } from '../chat-panel-messages'
import type { Chat, Message } from '@/types/chat'

export default defineComponent({
  name: 'ChatPanel',
  components: {
    ChatPanelHeader,
    ChatPanelForm,
    ChatPanelMessages,
  },
  props: {
    chat: {
      type: Object as PropType<Chat | null>,
      default: null,
    },
    messages: {
      type: Array as PropType<Message[]>,
      default: () => [],
    },
  },
  emits: ['sendMessage', 'exitChat'],
  setup(props, { emit }) {
    const draft = ref('')

    const handleSend = (): void => {
      const text = draft.value.trim()
      if (!text) return

      emit('sendMessage', text)
      draft.value = ''
    }

    const handleExitChat = (): void => {
      emit('exitChat')
    }

    const handleGlobalKeydown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape' && props.chat) {
        handleExitChat()
      }
    }

    onMounted(() => {
      window.addEventListener('keydown', handleGlobalKeydown)
    })

    onBeforeUnmount(() => {
      window.removeEventListener('keydown', handleGlobalKeydown)
    })

    return {
      draft,
      handleSend,
      handleExitChat,
    }
  },
})
