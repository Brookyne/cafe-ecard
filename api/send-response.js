export default async function handler(request, response) {
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method not allowed' });
  }

  const { message, time } = request.body || {};
  if (typeof message !== 'string' || !message.trim() || message.length > 200) {
    return response.status(400).json({ error: 'Invalid response' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const toEmail = process.env.RESEND_TO_EMAIL || 'pnguyen196196@gmail.com';

  if (!apiKey || !fromEmail) {
    return response.status(500).json({ error: 'Email service is not configured' });
  }

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        subject: 'Phản hồi từ thiệp cà phê của Nhi',
        text: `${message}\nThời gian: ${typeof time === 'string' ? time : 'Không rõ'}`
      })
    });

    if (!resendResponse.ok) {
      console.error('Resend error:', await resendResponse.text());
      return response.status(502).json({ error: 'Email provider rejected the message' });
    }

    return response.status(200).json({ ok: true });
  } catch (error) {
    console.error('Email request failed:', error);
    return response.status(500).json({ error: 'Unable to send email' });
  }
}
