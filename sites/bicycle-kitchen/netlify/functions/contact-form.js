exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const params = new URLSearchParams(event.body);
  const name    = params.get('name') || '';
  const email   = params.get('email') || '';
  const subject = params.get('subject') || '';
  const message = params.get('message') || '';

  console.log(`New contact form submission:
  Name:    ${name}
  Email:   ${email}
  Subject: ${subject}
  Message: ${message}
  `);

  return {
    statusCode: 302,
    headers: { Location: '/contact-thanks.html' },
    body: '',
  };
};
