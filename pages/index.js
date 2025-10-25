import { signIn, signOut, useSession } from 'next-auth/react'
import { useState } from 'react'

export default function Home() {
  const { data: session } = useSession()
  const [openaiKey, setOpenaiKey] = useState(() => typeof window !== 'undefined' ? localStorage.getItem('openaiKey') || '' : '')
  const [emails, setEmails] = useState([])
  const [xCount, setXCount] = useState(15)
  const [classifying, setClassifying] = useState(false)

  function saveKey() {
    localStorage.setItem('openaiKey', openaiKey)
    alert('OpenAI key saved to localStorage')
  }

  async function fetchEmails() {
    const res = await fetch(`/api/gmail/fetch?max=${xCount}`)
    if (!res.ok) return alert(await res.text())
    const js = await res.json()
    setEmails(js)
  }

  async function classify() {
    const key = localStorage.getItem('openaiKey')
    if (!key) return alert('Please save your OpenAI key first')
    setClassifying(true)
    const res = await fetch('/api/classify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ openaiKey: key, emails })
    })
    setClassifying(false)
    if (!res.ok) return alert(await res.text())
    const { classifications } = await res.json()
    setEmails(emails.map((e, i) => ({ ...e, category: classifications[i] || 'General' })))
  }

  return (
    <div className="min-h-screen p-8 bg-slate-50">
      <div className="max-w-4xl mx-auto bg-white rounded-xl p-6 shadow">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">MagicSlides — Email Classifier</h1>
          <div>
            {session ? (
              <>
                <span className="mr-4">{session.user.email}</span>
                <button onClick={() => signOut()} className="btn">Sign out</button>
              </>
            ) : (
              <button onClick={() => signIn('google')} className="btn">Sign in with Google</button>
            )}
          </div>
        </div>

        <hr className="my-4" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium">OpenAI API Key (will be saved to localStorage)</label>
            <input value={openaiKey} onChange={(e) => setOpenaiKey(e.target.value)} placeholder="sk-..." className="w-full rounded p-2 border" />
            <div className="mt-2">
              <button onClick={saveKey} className="btn">Save OpenAI Key</button>
            </div>

            <div className="mt-6">
              <label className="block text-sm">Fetch last X emails:</label>
              <input type="number" value={xCount} onChange={(e)=>setXCount(Number(e.target.value))} className="w-24 rounded p-2 border" />
              <button onClick={fetchEmails} className="ml-2 btn">Fetch</button>
            </div>

            <div className="mt-6">
              <button onClick={classify} className="btn" disabled={classifying}>{classifying ? 'Classifying...' : 'Classify fetched emails'}</button>
            </div>
          </div>

          <div>
            <h2 className="font-medium">Fetched emails ({emails.length})</h2>
            <div className="mt-3 space-y-3">
              {emails.map((em, i) => (
                <div key={i} className="p-3 border rounded">
                  <div className="flex justify-between">
                    <div>
                      <div className="font-semibold">{em.subject || '(no subject)'}</div>
                      <div className="text-sm text-slate-600">{em.from} • {em.snippet}</div>
                    </div>
                    <div className="text-sm font-medium">{em.category || '—'}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}
