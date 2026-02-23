import { defineComponent, nextTick, onMounted, ref, watch, type PropType } from 'vue'
import type { Message } from '@/types/chat'

export default defineComponent({
  name: 'ChatPanelMessages',
  props: {
    messages: {
      type: Array as PropType<Message[]>,
      default: () => [],
    },
    chatId: {
      type: Number as PropType<number | null>,
      default: null,
    },
  },
  setup(props) {
    const listRef = ref<HTMLElement | null>(null)
    const scrollToBottom = async (): Promise<void> => {
      await nextTick()
      if (!listRef.value) return
      listRef.value.scrollTop = listRef.value.scrollHeight
    }

    watch(
      () => [props.chatId, props.messages.length],
      () => {
        scrollToBottom()
      },
      { immediate: true },
    )

    onMounted(scrollToBottom)

    const formatTime = (timestamp: number): string =>
      new Date(timestamp).toLocaleTimeString('ru-RU', {
        hour: '2-digit',
        minute: '2-digit',
      })

    return { listRef, formatTime }
  },
})
