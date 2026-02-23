const MIN_REPLY_DELAY = 1000
const MAX_REPLY_DELAY = 2000

const randomBetween = (min: number, max: number): number => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export const scheduleAutoReply = (onReply: () => void): number => {
  const delay = randomBetween(MIN_REPLY_DELAY, MAX_REPLY_DELAY)
  return window.setTimeout(onReply, delay)
}
