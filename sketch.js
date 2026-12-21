// 後端代理：金鑰只放在部署平台的環境變數，前端看不到。
// 部署前請先在 ChatPDF 後台作廢舊金鑰、產生新金鑰，
// 再到部署平台（Vercel / Netlify 等）設定環境變數：
//   CHATPDF_API_KEY   = 新金鑰
//   CHATPDF_SOURCE_ID = 你的 sourceId
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const apiKey = process.env.CHATPDF_API_KEY;
  const sourceId = process.env.CHATPDF_SOURCE_ID;
  if (!apiKey || !sourceId) return res.status(500).json({ error: 'Server not configured' });

  const messages = req.body && req.body.messages;
  if (!Array.isArray(messages) || !messages.length) {
    return res.status(400).json({ error: 'messages is required' });
  }
  try {
    const upstream = await fetch('https://api.chatpdf.com/v1/chats/message', {
      method: 'POST',
      headers: { 'x-api-key': apiKey, 'Content-Type': 'application/json' },
      body: JSON.stringify({ sourceId, messages })
    });
    const data = await upstream.json().catch(() => ({}));
    if (!upstream.ok) return res.status(upstream.status).json({ error: 'Upstream error' });
    return res.status(200).json({ content: data.content || '' });
  } catch (e) {
    return res.status(502).json({ error: 'Upstream unreachable' });
  }
}
//Backend proxy: The key is only placed in the environment variables of the deployment platform, and cannot be seen in the front end.//Before deployment, please make the old key in the ChatPDF background and generate a new key.//Then go to the deployment platform (Vercel/Netlify, etc.) to set the environment variables://CHATPDF_API_KEY = new key//CHATPDF_SOURCE_ID = your sourceIdexport default async function handler (req, res) {if (req.method! == 'POST') return res.status (405).json ({error: 'Method not allowed'}); const apiKey = process.env.CHATPDF_API_KEY; const sourceId = process.env.CHATPDF_SOURCE_ID; if (! apiKey | |! sourceId) return res.status (500).json ({error: 'Server not configured'}); const messages = req.body & & req.body.messages; if (! Array.isArray (messages) | |! Messages.length) {return res.status (400).json ({error: 'messages is required'});} try {const upstream = await fetch ('https://api.chatpdf.com/v1/chats/message', {method: 'POST', headers: {'x-api-key': apiKey, 'Content-Type': 'application/json'}, body: JSON.stringify ({sourceId, messages}) }); const data = await upside.json ().catch (() => ({})); if (! Upside.ok) return res.status (upside.status).json ({error: 'Upstream error'}); return res.status (200).json ({content: data.content || '' });} catch (e) {return res.status (502).json ({error: 'Upstream unreachable ' });}}