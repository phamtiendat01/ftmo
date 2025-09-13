import React, { useState } from 'react'

type SendResult = { ok: boolean; message?: string }

const ActivationEmail: React.FC = () => {
  const [to, setTo] = useState('')
  const [accountId, setAccountId] = useState('61702095')
  const [password, setPassword] = useState('')
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState<SendResult | null>(null)

  const subject = 'HFM - Tài khoản myHF của bạn đã được kích hoạt'

  const buildHtml = () => {
    return `
      <div style="font-family: Arial, Helvetica, sans-serif; color:#222;">
        <div style="padding:24px; background:#f4f4f4; border-radius:6px;">
          <div style="display:flex; align-items:center; gap:12px; margin-bottom:18px;">
            <img src="/logoweb.webp" alt="HFM" style="height:40px;"/>
            <div style="font-weight:700; font-size:18px;">HFM - HF Markets</div>
          </div>

          <p>Kính gửi Quý khách hàng,</p>
          <p>Xin chúc mừng, tài khoản myHF của bạn đã được kích hoạt!</p>

          <h4>Thông tin đăng nhập</h4>
          <p>
            <strong>myHF Tài khoản ID:</strong> ${accountId}<br/>
            <strong>Mật khẩu:</strong> ${password || 'Mật khẩu bạn đã sử dụng trong quá trình đăng ký.'}
          </p>

          <p style="color:#b33; font-size:13px;">
            Vui lòng không chia sẻ mật khẩu của bạn với bất kì ai, ngay cả với HFM và đội ngũ hỗ trợ. Xin lưu ý rằng HFM nghiêm cấm giao dịch với bên thứ 3.
          </p>

          <h6 style="font-weight: 600; color:red;">Bắt đầu giao dịch chỉ trong ít phút</h6>
          <div style="display:flex; flex-direction:row; gap:6px; font-size:14px; align-items:center; margin-top:12px; margin-bottom:48px;">
            <span>Hoàn thành Hồ sơ</span>
            <span style="color:red; font-size:16px;">➤</span>
            <span>Tài khoản Giao dịch Ký quỹ</span>
            <span style="color:red; font-size:16px;">➤</span>
            <span>Bắt đầu Giao dịch</span>
          </div>

          <p style="margin-top:18px;">
            <a href="/sign-in" target="_blank" style="display:inline-block;padding:10px 18px;background:#E9B460;color:#fff;border-radius:6px;text-decoration:none;">Đăng Nhập Ngay</a>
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
      text: `Kính gửi Quý khách hàng,\n\nXin chúc mừng, tài khoản myHF của bạn đã được kích hoạt!\n\nID: ${accountId}\nPassword: ${password || '[the password you used during registration]'}\n\nĐăng nhập: /login`,
    }

    try {
      // Attempt to call backend endpoint. If not available, user can use mailto fallback.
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

export default ActivationEmail
