// plan: is a reminder due now?   send: send it.
// REMINDER is the setup key copied from the app: { s: push subscription, pub, key, tz }.
const FROM = 17, UNTIL = 20; // local hours

const say = m => console.error(m); // stdout is reserved for the workflow's outputs
const raw = (process.env.REMINDER || '').trim(), force = process.env.FORCE === 'true';

if (!raw) {
  if (force) { say('::error::No REMINDER secret yet. Copy the setup key from the app (Settings, Daily reminder) and add it to this repository as a secret named REMINDER.'); process.exit(1); }
  say('No REMINDER secret yet, so there is nothing to send.');
  if (process.argv[2] === 'plan') console.log('due=false');
  process.exit(0);
}

let cfg;
try {
  cfg = JSON.parse(Buffer.from(raw, 'base64').toString('utf8'));
  if (!cfg.s.endpoint.startsWith('https://') || !cfg.s.keys.p256dh || !cfg.s.keys.auth || !cfg.pub || !cfg.key) throw 0;
  new Intl.DateTimeFormat('en', { timeZone: cfg.tz });
} catch { say('::error::The REMINDER secret is incomplete. Copy the setup key from the app again and paste all of it.'); process.exit(1); }

const now = process.env.NOW ? new Date(process.env.NOW) : new Date();
const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: cfg.tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(now).map(x => [x.type, x.value]));
const date = `${p.year}-${p.month}-${p.day}`, hour = +p.hour;

if (process.argv[2] === 'plan') {
  console.log(`due=${force || (hour >= FROM && hour < UNTIL)}\ndate=${date}`);
} else {
  const { default: push } = await import('web-push');
  const left = (UNTIL - hour) * 3600 - p.minute * 60; // give up at 8 pm if the phone is off
  try {
    await push.sendNotification(cfg.s, JSON.stringify({ type: 'daily' }), {
      TTL: force ? 3600 : Math.max(60, left), urgency: 'high',
      vapidDetails: { subject: 'https://github.com/' + (process.env.GITHUB_REPOSITORY || 'example/example'), publicKey: cfg.pub, privateKey: cfg.key }
    });
    say('Reminder sent.');
  } catch (e) {
    // Never print the error itself: it contains the phone's private push address.
    const gone = e.statusCode === 404 || e.statusCode === 410;
    say('::error::' + (gone ? 'The phone is no longer registered. In the app, open Settings, Daily reminder, set it up again and update the REMINDER secret.' : `The push service refused the reminder (status ${e.statusCode || e.code || 'unknown'}).`));
    process.exit(1);
  }
}
