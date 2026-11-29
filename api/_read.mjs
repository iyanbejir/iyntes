// Helper: baca seluruh body request (stream) menjadi Buffer.
// Dipakai oleh to-url.mjs (bodyParser dimatikan di sana).
export async function readBody(req, limit = 25 * 1024 * 1024) {
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > limit) throw new Error('Body terlalu besar');
    chunks.push(c);
  }
  return Buffer.concat(chunks);
}
