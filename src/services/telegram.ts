const BOT_TOKEN = import.meta.env.VITE_TELEGRAM_BOT_TOKEN as string
const CHAT_ID = import.meta.env.VITE_TELEGRAM_CHAT_ID as string

const BASE_URL = `https://api.telegram.org/bot${BOT_TOKEN}`

interface QuoteFormData {
  name: string
  phone: string
  carYear: string
  carMake: string
  carModel: string
  kilometrage: string
  carCondition: string
  message: string
}

function escapeHtml(text: string): string {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function formatMessage(form: QuoteFormData): string {
  const lines = [
    `🚗 <b>New Quote Request</b>`,
    ``,
    `<b>Contact Information</b>`,
    `Name: ${escapeHtml(form.name)}`,
    `Phone: ${escapeHtml(form.phone)}`,
    ``,
    `<b>Vehicle Details</b>`,
    `Year: ${escapeHtml(form.carYear)}`,
    `Make: ${escapeHtml(form.carMake)}`,
    `Model: ${escapeHtml(form.carModel)}`,
    `Kilometrage: ${form.kilometrage ? escapeHtml(form.kilometrage) + ' km' : 'Not specified'}`,
    `Condition: ${escapeHtml(form.carCondition)}`,
  ]

  if (form.message.trim()) {
    lines.push(``, `<b>Additional Notes</b>`, escapeHtml(form.message))
  }

  return lines.join('\n')
}

async function sendTextMessage(text: string): Promise<void> {
  const response = await fetch(`${BASE_URL}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: CHAT_ID,
      text,
      parse_mode: 'HTML',
    }),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(`Telegram sendMessage failed: ${response.status} ${error.description ?? ''}`)
  }
}

async function sendPhoto(photo: File, caption?: string): Promise<void> {
  const formData = new FormData()
  formData.append('chat_id', CHAT_ID)
  formData.append('photo', photo)
  if (caption) {
    formData.append('caption', caption)
  }

  const response = await fetch(`${BASE_URL}/sendPhoto`, {
    method: 'POST',
    body: formData,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(`Telegram sendPhoto failed: ${response.status} ${error.description ?? ''}`)
  }
}

export async function submitQuoteToTelegram(
  form: QuoteFormData,
  photos: File[]
): Promise<void> {
  const text = formatMessage(form)
  await sendTextMessage(text)

  for (let i = 0; i < photos.length; i++) {
    const caption =
      i === 0
        ? `Photos from ${form.name} (${form.carYear} ${form.carMake} ${form.carModel})`
        : undefined
    await sendPhoto(photos[i], caption)
  }
}
