/**
 * Cloudflare Pages Function : POST /api/subscribe  { email }
 * Inscrit l'email dans l'audience Mailchimp en double opt-in (status "pending").
 *
 * Variables d'environnement (dashboard Cloudflare Pages > Settings > Variables, en "Secret") :
 *   MAILCHIMP_API_KEY  ex. "abc123...-us19" (le suffixe donne le datacenter)
 *   LIST_ID            identifiant de l'audience
 *
 * Réponse : { status: "success" | "already_member" | "invalid_email" | "server_error" }
 * Les textes affichés sont dans src/content/pages/home.yaml (signup.messages).
 */

interface Env {
  MAILCHIMP_API_KEY: string;
  LIST_ID: string;
}

const json = (status: string, httpStatus = 200) =>
  new Response(JSON.stringify({ status }), {
    status: httpStatus,
    headers: { 'Content-Type': 'application/json' },
  });

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  let email: unknown;
  try {
    ({ email } = (await request.json()) as { email?: unknown });
  } catch {
    return json('invalid_email', 400);
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return json('invalid_email', 400);
  }

  const apiKey = env.MAILCHIMP_API_KEY;
  const dc = apiKey?.split('-')[1];
  if (!apiKey || !dc || !env.LIST_ID) {
    console.error('Mailchimp non configuré (MAILCHIMP_API_KEY / LIST_ID)');
    return json('server_error', 500);
  }

  const res = await fetch(`https://${dc}.api.mailchimp.com/3.0/lists/${env.LIST_ID}/members`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${btoa(`anystring:${apiKey}`)}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email_address: email, status: 'pending' }),
  });

  if (res.ok) return json('success');

  const error = (await res.json().catch(() => ({}))) as { title?: string; detail?: string };
  if (error.title === 'Member Exists') return json('already_member');
  if (res.status === 400) return json('invalid_email', 400);

  console.error('Erreur Mailchimp', res.status, error.title, error.detail);
  return json('server_error', 502);
};
