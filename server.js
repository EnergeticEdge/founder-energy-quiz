require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

const VALID_STATES = ['fog', 'frantic', 'blocked', 'edge'];
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/subscribe', async (req, res) => {
  const { firstName, email, state, consent } = req.body || {};

  if (!email || !EMAIL_RE.test(email) || !firstName) {
    return res.status(400).json({ ok: false, error: 'Missing or invalid required fields' });
  }

  const quizState = VALID_STATES.includes(state) ? state : 'fog';

  const apiKey = process.env.BEEHIIV_API_KEY;
  const publicationId = process.env.BEEHIIV_PUBLICATION_ID;

  if (!apiKey || !publicationId) {
    console.error('Beehiiv env vars are not configured');
    return res.status(503).json({ ok: false, error: 'Subscription service not configured' });
  }

  try {
    const beehiivRes = await fetch(
      `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          email,
          reactivate_existing: true,
          send_welcome_email: false,
          utm_source: 'founder-energy-quiz',
          custom_fields: [
            { name: 'first_name', value: firstName },
            { name: 'quiz_state', value: quizState }
          ]
        })
      }
    );

    if (!beehiivRes.ok) {
      const errText = await beehiivRes.text();
      console.error('Beehiiv subscribe failed:', beehiivRes.status, errText);
      return res.status(502).json({ ok: false, error: 'Beehiiv request failed' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Beehiiv subscribe error:', err);
    return res.status(502).json({ ok: false, error: 'Beehiiv request errored' });
  }
});

app.listen(port, () => {
  console.log(`Founder Energy Quiz running on port ${port}`);
});
