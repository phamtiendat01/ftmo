import React, { useState } from 'react'

type SendResult = { ok: boolean; message?: string }

const ResetPasswordMail: React.FC = () => {
  const [to, setTo] = useState('')
  const [accountId, setAccountId] = useState('61702095')
  const [password, setPassword] = useState('')
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<SendResult | null>(null)

  const subject = 'HFM - Đặt lại mật khẩu tài khoản của bạn'

  const buildHtml = () => {
    return `
      <div style="font-family: Arial, Helvetica, sans-serif; color:#222;">
        <div style="padding:24px; background:#f4f4f4; border-radius:6px;">
          <div style="display:flex; align-items:center; gap:12px; margin-bottom:18px;">
            <img src="/logoweb.webp" alt="HFM" style="height:40px;"/>
            <div style="font-weight:700; font-size:18px;">HFM - HF Markets</div>
          </div>

          <h1 style="font-size:24px; font-weight:700; color:#1a1a1a; margin:0 0 24px 0; text-align:center;">
            ĐẶT LẠI MẬT KHẨU
          </h1>

          <p>Kính gửi Quý khách hàng,</p>
          <p>Ai đó vừa yêu cầu thay đổi thông tin đăng nhập tài khoản HFM của bạn. Nếu đó thật sự là bạn, hãy nhấp vào liên kết bên dưới để cài đặt.</p>

          <p style="color:red;">
            Liên kết này sẽ hết hạn trong vòng 30 phút.
          </p>

          <p style="color:#000; margin-bottom:12px;">
            Nếu bạn không muốn cài đặt lại thông tin đăng nhập của mình, chỉ cần bỏ qua thông báo này và sẽ không có gì bị thay đổi.
          </p>

          <p style="margin-top:18px; text-align:center; margin-top:40px;">
            <a href="/reset-password?token=abc123" target="_blank" style="display:inline-block;padding:10px 18px;background:#3b82f6;color:#fff;border-radius:6px;text-decoration:none;">Đặt Lại Mật Khẩu</a>
          </p>
          <hr />

          <p style="margin-top:24px; color:#888; font-size:12px; text-align:center;">
            Nếu bạn có bất kỳ câu hỏi nào, đừng ngần ngại 
            <a href="mailto:support@hfm.com" style="color:#3b82f6;">liên hệ với chúng tôi</a>, 24/7.
          </p>

          <p>Trân trọng,<br/>Đội ngũ HFM</p>
        </div>
      </div>
    `
  }

  const sendEmail = async () => {
    setSending(true)
    setResult(null)

    const payload = {
      to,
      subject,
      html: buildHtml(),
      text: `HFM - Đặt lại mật khẩu\n\nKính gửi Quý khách hàng,\n\nAi đó vừa yêu cầu thay đổi thông tin đăng nhập tài khoản HFM của bạn.\n\nNếu đó thật sự là bạn, hãy truy cập: /reset-password?token=abc123\n\nLiên kết sẽ hết hạn trong 30 phút.\n\nLiên hệ: support@hfm.com\n\nTrân trọng,\nĐội ngũ HFM`,
    }

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (res.ok) {
        setResult({ ok: true, message: 'Email sent (backend).' })
      } else {
        const text = await res.text()
        setResult({ ok: false, message: `Backend error: ${text}` })
      }
    } catch (err) {
      setResult({ ok: false, message: 'Failed to contact backend, using mailto fallback.' })
      const mailto = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(payload.text)}`
      window.location.href = mailto
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-300 flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-3xl w-full bg-[#f4f4f4] shadow-md rounded-md p-8">
        <div className="mb-6">
          <div className="prose max-w-none">
            <div className="p-4 border rounded">
              <div dangerouslySetInnerHTML={{ __html: buildHtml() }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResetPasswordMail
