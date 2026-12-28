const PAID_GENERATION_ENABLED = false;
const FAL_KEY = process.env.FAL_KEY;
const generationAvailable = PAID_GENERATION_ENABLED && Boolean(FAL_KEY);

module.exports = function generationsRoute(request, response) {
  response.setHeader('Cache-Control', 'no-store');
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('X-Content-Type-Options', 'nosniff');

  if (request.method !== 'GET' && request.method !== 'POST') {
    response.setHeader('Allow', 'GET, POST');
    return response.status(405).json({ status: 'unavailable', message: 'Method not allowed.' });
  }

  if (!generationAvailable) {
    return response.status(503).json({
      status: 'disabled',
      message: 'Paid generation is disabled. Owner authentication, durable job and budget storage, current pricing approval, and an authorized source-image transfer are required before submission.'
    });
  }

  return response.status(503).json({
    status: 'unavailable',
    message: 'Generation service is not configured.'
  });
};
