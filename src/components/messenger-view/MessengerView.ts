import { computed, defineComponent, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ChatPanel } from '../panel/chat-panel'
import { ChatListView } from '../chats/chat-list-view'
import { useChatStore } from '../../stores/chatStore'

const MOBILE_BREAKPOINT = 992

export default defineComponent({
  name: 'MessengerView',
  components: {
    ChatListView,
    ChatPanel,
  },
  setup() {
    const chatStore = useChatStore()
    const route = useRoute()
    const router = useRouter()
    const isMobileView = ref(false)

    const chatIdParam = computed<number | null>(() => {
      const rawChatId = route.params.chatId
      if (rawChatId === undefined || rawChatId === null || rawChatId === '') {
        return null
      }

      const value = Number(rawChatId)
      return Number.isFinite(value) ? value : null
    })
    const isInChatView = computed<boolean>(() => chatIdParam.value !== null)
    const showSidebar = computed<boolean>(() => !isMobileView.value || !isInChatView.value)
    const showChatPanel = computed<boolean>(() => !isMobileView.value || isInChatView.value)

    const updateViewportFlag = (): void => {
      isMobileView.value = window.innerWidth < MOBILE_BREAKPOINT
    }

    onMounted(async () => {
      updateViewportFlag()
      window.addEventListener('resize', updateViewportFlag)

      await chatStore.initialize()

      if (chatIdParam.value && chatStore.chats.some((chat) => chat.id === chatIdParam.value)) {
        chatStore.selectChat(chatIdParam.value)
        return
      }
      chatStore.clearActiveChat()
      if (route.path !== '/chat') router.replace('/chat')
    })

    onBeforeUnmount(() => {
      window.removeEventListener('resize', updateViewportFlag)
    })

    watch(chatIdParam, (chatId) => {
      if (chatId === null) {
        if (chatStore.activeChatId !== null) chatStore.clearActiveChat()
        return
      }
      if (chatStore.activeChatId === chatId) return
      if (!chatStore.chats.some((chat) => chat.id === chatId)) return

      chatStore.selectChat(chatId)
    })

    const handleSelectChat = (chatId: number): void => {
      chatStore.selectChat(chatId)
      router.push(`/chat/${chatId}`)
    }

    const handleSendMessage = (text: string): void => {
      chatStore.sendMessage(text)
    }

    const handleExitChat = (): void => {
      chatStore.clearActiveChat()
      router.push('/chat')
    }

    return {
      chatStore,
      isMobileView,
      isInChatView,
      showSidebar,
      showChatPanel,
      handleSelectChat,
      handleSendMessage,
      handleExitChat,
    }
  },
})
