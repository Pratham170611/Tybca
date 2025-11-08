import fetch from 'node-fetch';

export async function sendSms({ to, message }) {
  const apiKey = process.env.FAST2SMS_API_KEY;
  if (!apiKey) return { skipped: true };
  const payload = {
    route: 'v3',
    sender_id: process.env.FAST2SMS_SENDER_ID || 'SVKBCA',
    message,
    language: 'english',
    numbers: Array.isArray(to) ? to.join(',') : to
  };
  const res = await fetch('https://www.fast2sms.com/dev/bulkV2', {
    method: 'POST',
    headers: {
      authorization: apiKey,
      'content-type': 'application/json'
    },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  return data;
}


