import { computed, defineComponent, type PropType } from 'vue'
import type { Chat } from '@/types/chat'

export default defineComponent({
  name: 'ChatPanelHeader',
  props: {
    chat: {
      type: Object as PropType<Chat>,
      required: true,
    },
  },
  emits: ['exitChat'],
  setup(props, { emit }) {
    const statusLabel = computed(() => {
      return props.chat.status === 'online' ? 'Онлайн' : 'Оффлайн'
    })

    const emitExitChat = (): void => {
      emit('exitChat')
    }

    return {
      statusLabel,
      emitExitChat,
    }
  },
})
