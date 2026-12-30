import process from 'node:process'

export async function POST(req, env = process.env) {
  const { message, year } = await req.json()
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