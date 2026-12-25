import { handleVerifyPaymentRequest } from '../server/verifyPayment.js';
import { handleVerifyTokenRequest } from '../server/verifyToken.js';

export const config = {
  maxDuration: 30,
  api: {
    bodyParser: {
      sizeLimit: '6mb',
    },
  },
};

export default async function handler(req, res) {
  const route =
    req.query?.__route ||
    new URL(req.url || '/', 'http://localhost').searchParams.get('__route');
  try {
    if (route === 'verify-token') return await handleVerifyTokenRequest(req, res);
    return await handleVerifyPaymentRequest(req, res);
  } catch (error) {
    console.error('[api/verify-payment]', error);
    if (!res.headersSent) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  }
}
