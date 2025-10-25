import { getSession } from 'next-auth/react'
import axios from 'axios'

async function getMessageDetails(accessToken, msgId) {
  const url = `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msgId}?format=full`
  const res = await axios.get(url, { headers: { Authorization: `Bearer ${accessToken}` } })
  const data = res.data
  const headers = (data.payload?.headers || []).reduce((acc, h) => { acc[h.name] = h.value; return acc }, {})
  const snippet = data.snippet
  let body = ''
  const parts = data.payload?.parts || []
  if (!parts.length && data.payload?.body?.data) body = Buffer.from(data.payload.body.data, 'base64').toString('utf8')
  else {
    const part = parts.find(p => p.mimeType === 'text/plain') || parts[0]
    if (part?.body?.data) body = Buffer.from(part.body.data, 'base64').toString('utf8')
  }
  return {
    id: data.id,
    threadId: data.threadId,
    subject: headers['Subject'] || '',
    from: headers['From'] || headers['From'],
    snippet,
    body
  }
}

export default async function handler(req, res) {
  const session = await getSession({ req })
  if (!session) return res.status(401).send('Not authenticated')
  const accessToken = session.accessToken
  const max = Number(req.query.max || 15)

  try {
    const listUrl = `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=${max}&q=`
    const listResp = await axios.get(listUrl, { headers: { Authorization: `Bearer ${accessToken}` } })
    const messages = listResp.data.messages || []
    const details = await Promise.all(messages.map(m => getMessageDetails(accessToken, m.id)))
    res.json(details)
  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).send('Failed to fetch emails')
  }
}
