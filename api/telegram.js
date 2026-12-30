import process from 'node:process'

async function sendTelegram(payload, env) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return Response.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const { message, year } = payload
  const text = String(message || '').trim()
  if (!text) return Response.json({ error: 'Empty message' }, { status: 400 })

  const token = env.TELEGRAM_BOT_TOKEN
  const chatId = env.TELEGRAM_CHAT_ID
  if (!token || !chatId) {
    console.error('Telegram API is missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID')
    return Response.json({ error: 'Telegram is not configured' }, { status: 500 })
  }

  const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: `New Year ${year ?? ''} note:\n${text.slice(0, 1000)}`,
    }),
  })

  if (!tgRes.ok) return Response.json({ error: 'Telegram failed' }, { status: 502 })
  return Response.json({ ok: true })
}

export async function POST(req, env = process.env) {
  return sendTelegram(await req.json(), env)
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.statusCode = 405
    res.end()
    return
  }

  try {
    const response = await sendTelegram(req.body, process.env)
    res.statusCode = response.status
    res.setHeader('Content-Type', 'application/json')
    res.end(await response.text())
  } catch (error) {
    console.error('Telegram API request failed:', error)
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify({ error: 'Telegram request failed' }))
  }
}
