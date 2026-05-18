// Netlify Forms handles submissions automatically when you add
// data-netlify="true" to your <form> element — no code needed for that.
//
// This function is here if you want to send an email notification
// via a third-party service (SendGrid, Resend, etc.).
// Set NOTIFICATION_EMAIL in your Netlify environment variables.

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const params = new URLSearchParams(event.body);
  const name    = params.get('name') || '';
  const email   = params.get('email') || '';
  const company = params.get('company') || '';
  const message = params.get('message') || '';

  // Log to Netlify function logs (visible in Netlify dashboard)
  console.log(`New contact form submission:
  Name:    ${name}
  Email:   ${email}
  Company: ${company}
  Message: ${message}
  `);

  // Redirect to thank-you page
  return {
    statusCode: 302,
    headers: { Location: '/contact-thanks.html' },
    body: '',
  };
};
