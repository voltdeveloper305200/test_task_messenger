import { computed, defineComponent, onMounted, ref, watch } from 'vue'

export default defineComponent({
  name: 'ChatPanelForm',
  props: {
    modelValue: {
      type: String,
      default: '',
    },
  },
  emits: ['update:modelValue', 'sendMessage'],
  setup(props, { emit }) {
    const inputRef = ref<HTMLElement | null>(null)
    const isSendDisabled = computed<boolean>(() => !props.modelValue.trim())
    const isInputEmpty = computed<boolean>(() => !props.modelValue.trim())

    const getInputText = (): string => {
      return inputRef.value?.innerText ?? ''
    }

    const syncInputText = (value: string): void => {
      if (!inputRef.value) return
      if (getInputText() !== value) inputRef.value.innerText = value
    }

    const handleInput = (event: Event): void => {
      const target = event.target as HTMLElement
      emit('update:modelValue', target.innerText)
    }

    const emitSendMessage = (): void => {
      emit('sendMessage')
    }

    const handleKeydown = (event: KeyboardEvent): void => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault()
        emitSendMessage()
      }
    }

    onMounted(() => {
      syncInputText(props.modelValue)
    })

    watch(
      () => props.modelValue,
      (value) => {
        syncInputText(value)
      },
    )

    return {
      inputRef,
      isSendDisabled,
      isInputEmpty,
      handleInput,
      emitSendMessage,
      handleKeydown,
    }
  },
})
