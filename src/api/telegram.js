export async function POST(req) {
  const { message, year } = await req.json()
  const text = String(message || '').trim()
  if (!text) return Response.json({ error: 'Empty message' }, { status: 400 })

  const token = process.env.TELEGRAM_BOT_TOKEN
  const chatId = process.env.TELEGRAM_CHAT_ID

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