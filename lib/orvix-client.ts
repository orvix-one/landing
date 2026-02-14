const getBaseUrl = () => {
  const url = process.env.ORVIX_BASE_URL;
  if (!url) {
    throw new Error('ORVIX_BASE_URL is not set');
  }
  return url.replace(/\/$/, '');
};

export type WaitingListPayload = {
  email?: string;
  whatsapp?: string;
};

export async function submitWaitingList(
  payload: WaitingListPayload
): Promise<{ ok: boolean; error?: string }> {
  const body = { ...payload };
  if (body.email === '') delete body.email;
  if (body.whatsapp === '') delete body.whatsapp;

  const baseUrl = getBaseUrl();
  const res = await fetch(`${baseUrl}/api/public/waiting-list`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    return { ok: false, error: text || res.statusText };
  }
  return { ok: true };
}
