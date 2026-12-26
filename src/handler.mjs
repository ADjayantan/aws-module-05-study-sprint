// AWS HTTP API payload v2.0. The live demo uses the same handler.
const reply = (statusCode, data) => ({
  statusCode,
  headers: {'content-type':'application/json; charset=utf-8', 'cache-control':'no-store'},
  body: JSON.stringify(data)
});

export async function handler(event) {
  if (event.requestContext?.http?.method !== 'GET') {
    return reply(405, {error: 'Use GET.'});
  }
  const value = event.queryStringParameters?.minutes;
  if (typeof value !== 'string' || !/^[1-9][0-9]{0,2}$/.test(value) || Number(value) > 240) {
    return reply(400, {error: 'Enter a whole number from 1 to 240.'});
  }
  const minutes = Number(value);
  const sessions = [];
  let left = minutes;
  while (left > 0) {
    const duration = Math.min(left,25);
    sessions.push(duration);
    left -= duration;
  }
  const breakMinutes = (sessions.length - 1) * 5;
  return reply(200, {minutes, sessions, breakMinutes, totalMinutes: minutes + breakMinutes});
}
