// The site's few moving parts. No tracking, no cookies: the "your best" panel reads the game's own save,
// which lives in this browser (the game at play/ shares this address, so it can see it).
(() => {
  // ---- your best, from the game's save
  try {
    const s = JSON.parse(localStorage.getItem('vapekayak.v1') || 'null');
    if (s && (s.best || s.runs)) {
      document.getElementById('hs-body').innerHTML =
        'BEST <span>' + (s.best || 0) + '</span> VAPES<br>FURTHEST <span>' + (s.bestDist || 0) + 'M</span><br>' +
        'RUNS <span>' + (s.runs || 0) + '</span> &nbsp; WALLET <span>&pound;' + (s.cash || 0) + '</span>';
    }
  } catch { /* private mode: keep the default */ }

  // ---- the ticker: the game's own loading-screen wisdom, twice round so it loops seamlessly
  const tips = ['ALWAYS CHECK WHICH HOME IS YOUR MAIN HOME', 'STAMP DUTY CANNOT BE DODGED. BARGES CAN', 'SPECIALIST ADVICE IS CHEAPER THAN RESIGNING',
    'AIRPODS GO ON EXPENSES. VAPES DO NOT', 'FREE CLOTHES ARE NOT A POWER-UP. DECLARE THEM', 'SAVE THE DANCING FOR THE IBIZA DJ BOOTH',
    'THE OPERA IS THE OTHER WAY. BRING CHAMPAGNE', 'DO NOT CALL THE SWANS SCUM. THEY REMEMBER', 'NO STAMP DUTY PAYABLE ON KAYAKS',
    "THE LIGHTHOUSE IS NOT A VAPE SHOP", 'HMRC FLEET SIGHTED OFF THE STARBOARD BOW'];
  const t = document.getElementById('ticker');
  if (t) t.innerHTML = [...tips, ...tips].map((s) => '<span>&#9670; ' + s + '</span>').join('');

  // ---- mobile menu
  const nav = document.querySelector('.nav'), btn = document.querySelector('.nav-toggle');
  btn.addEventListener('click', () => { const open = nav.classList.toggle('open'); btn.setAttribute('aria-expanded', open); });
  nav.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => nav.classList.remove('open')));

  // ---- trailers: only one plays at a time
  const vids = [...document.querySelectorAll('video')];
  vids.forEach((v) => v.addEventListener('play', () => vids.forEach((o) => o !== v && o.pause())));

  // ---- up up down down left right left right b a
  const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  let i = 0;
  addEventListener('keydown', (e) => {
    i = e.key === code[i] ? i + 1 : (e.key === code[0] ? 1 : 0);
    if (i < code.length) return;
    i = 0;
    document.body.classList.remove('shake'); void document.body.offsetWidth; document.body.classList.add('shake');
    const c = document.querySelector('.insert-coin'); if (c) c.textContent = '+30 LIVES (NOT REALLY)';
  });
})();
