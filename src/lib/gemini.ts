import { GoogleGenerativeAI } from '@google/generative-ai'

const serverApiKey = process.env.GEMINI_API_KEY

export function getGeminiModel(userApiKey?: string) {
  const key = userApiKey || serverApiKey
  if (!key) throw new Error('No API key provided')
  const genAI = new GoogleGenerativeAI(key)
  return genAI.getGenerativeModel({ model: 'gemini-2.5-flash' })
}

export function isGeminiConfigured(): boolean {
  return !!serverApiKey && serverApiKey !== 'your_gemini_api_key_here'
}

export function validateApiKey(key: string): boolean {
  return key.startsWith('AIza') && key.length >= 39
}
