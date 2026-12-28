// Resolves to true only if Web3Forms confirms the message was accepted.
export async function send(data, fetchFn = fetch) {
  try {
    const res = await fetchFn('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
    });
    return res.ok && (await res.json()).success === true;
  } catch {
    return false;
  }
}
