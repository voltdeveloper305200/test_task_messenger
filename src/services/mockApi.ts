import axios from 'axios'
import type { ApiUser } from '../types/chat'

const USERS_URL = 'https://jsonplaceholder.typicode.com/users'

export const fetchUsers = async (limit = 5): Promise<ApiUser[] | void> => {
  try {
    const { data } = await axios.get<ApiUser[]>(USERS_URL)
    return data.slice(0, limit)
  } catch (error) {
    console.error('Ошибка получения пользователей:', error)
  }
}
