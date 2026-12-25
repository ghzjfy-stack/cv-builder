import { handleVerifyPaymentRequest } from '../server/verifyPayment.js';
import { handleVerifyTokenRequest } from '../server/verifyToken.js';

export default async function handler(req, res) {
  const route = req.query?.__route || new URL(req.url || '/', 'http://localhost').searchParams.get('__route');
  if (route === 'verify-token') return handleVerifyTokenRequest(req, res);
  return handleVerifyPaymentRequest(req, res);
}
