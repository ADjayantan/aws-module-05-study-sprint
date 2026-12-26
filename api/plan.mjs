import { handler } from '../src/handler.mjs';

export default async function plan(req, res) {
  const url = new URL(req.url, 'https://localhost');
  const result = await handler({
    version: '2.0',
    requestContext: {http: {method: req.method}},
    queryStringParameters: {minutes: url.searchParams.getAll('minutes').join(',')}
  });
  res.writeHead(result.statusCode, result.headers);
  res.end(result.body);
}
