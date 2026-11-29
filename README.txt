Struktur project (Vercel):

  index.html            <- UI utama (versi terbaru, player YouTube pakai embed resmi)
  api/ytm-search.mjs    <- pencarian YouTube Music
  api/ytm-lyrics.mjs    <- lirik cadangan
  api/to-url.mjs        <- upload file -> URL
  api/_read.mjs         <- helper untuk to-url (dibuat ulang, cek kalau kamu sudah punya sendiri)

Tidak ada: api/ytm-audio.mjs (sudah tidak dipakai).
File API lain milik kamu (shop, search, removebg, am-send-link, am-verify-link,
meme-ketagihan, dll) TIDAK ikut karena tidak pernah dikirim ke sini; biarkan
yang lama di project kamu.
