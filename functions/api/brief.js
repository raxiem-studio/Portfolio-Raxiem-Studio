// Cloudflare Pages Function: POST /api/brief
// Mengirim brief ke email agensi lewat Resend (https://resend.com).
// Set di Cloudflare Pages → Settings → Environment variables:
//   RESEND_API_KEY   — API key Resend
//   BRIEF_TO         — email tujuan, mis. halo@raxiemstudio.com
//   BRIEF_FROM       — pengirim terverifikasi, mis. "Raxiem Brief <brief@raxiemstudio.com>"

const MAX_FILE = 5 * 1024 * 1024
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

export async function onRequestPost({ request, env }) {
  let fd
  try {
    fd = await request.formData()
  } catch {
    return new Response('Bad request', { status: 400 })
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (fd.get('company_site')) return new Response('ok')

  const f = Object.fromEntries(['name', 'business', 'whatsapp', 'email', 'service', 'budget', 'deadline', 'message'].map((k) => [k, (fd.get(k) || '').toString().slice(0, 4000)]))
  if (!f.name || f.whatsapp.replace(/\D/g, '').length < 9 || f.message.length < 10) {
    return new Response('Data belum lengkap', { status: 422 })
  }
  if (!env.RESEND_API_KEY || !env.BRIEF_TO || !env.BRIEF_FROM) {
    return new Response('Email belum dikonfigurasi', { status: 503 })
  }

  const attachments = []
  const file = fd.get('reference')
  if (file && typeof file === 'object' && file.size > 0 && file.size <= MAX_FILE) {
    const buf = new Uint8Array(await file.arrayBuffer())
    let bin = ''
    for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000))
    attachments.push({ filename: file.name || 'referensi', content: btoa(bin) })
  }

  const rows = Object.entries(f).map(([k, v]) => `<tr><td style="padding:6px 12px;color:#625c53">${k}</td><td style="padding:6px 12px">${esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('')
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.BRIEF_FROM,
      to: [env.BRIEF_TO],
      reply_to: f.email || undefined,
      subject: `Brief baru: ${f.name}${f.business ? ' — ' + f.business : ''} (${f.service || 'layanan?'})`,
      html: `<h2>Brief baru dari website</h2><table>${rows}</table>`,
      attachments,
    }),
  })
  if (!res.ok) return new Response('Gagal mengirim email', { status: 502 })
  return new Response('ok')
}
