import axios from 'axios'

const PROMPT = (email) => `Classify the following email into one of these categories: Important, Promotions, Social, Marketing, Spam, General.\n\nEmail subject: ${email.subject}\nFrom: ${email.from}\nSnippet: ${email.snippet}\nFull body: ${email.body}\n\nReturn a single word category exactly matching one of: Important, Promotions, Social, Marketing, Spam, General.`

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Use POST')
  const { openaiKey, emails } = req.body
  if (!openaiKey) return res.status(400).send('Missing openaiKey')
  if (!Array.isArray(emails)) return res.status(400).send('Missing emails array')

  try {
    const classifications = []
    for (const email of emails) {
      const prompt = PROMPT(email)
      const resp = await axios.post('https://api.openai.com/v1/chat/completions', {
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0
      }, {
        headers: { Authorization: `Bearer ${openaiKey}`, 'Content-Type': 'application/json' }
      })
      const text = resp.data.choices?.[0]?.message?.content?.trim() || 'General'
      const cat = (['Important','Promotions','Social','Marketing','Spam','General'].find(c=> text.toLowerCase().includes(c.toLowerCase())) ) || text.split('\n')[0].split('.')[0]
      classifications.push(cat || 'General')
    }

    res.json({ classifications })
  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).send('Failed to classify emails: ' + (err.response?.data?.error?.message || err.message))
  }
}
