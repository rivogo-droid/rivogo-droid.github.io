// The way into the App Store, for the page and the playable round: every .get button is a plain link to the store.
// TikTok's browser refuses every store link; there the button opens Safari by its own scheme, and Safari goes on into the
// App Store (it has to be a real link under the finger, no script). Instagram refuses that scheme too. If the page is still open after the tap, a short help appears.
(function () {
  var ua = navigator.userAgent || '', q = /[?&]lang=(de|en)/.exec(location.search), de = q ? q[1] === 'de' : /^de/i.test(navigator.language || 'de');
  var URL_ = 'https://apps.apple.com/app/id6850311318';
  var T = de ? ['App Store geht nicht auf?', 'Tippe oben rechts auf die <strong>drei Punkte</strong> oder den <strong>Pfeil</strong>.', 'Wähle <strong>Im Browser öffnen</strong>.', 'Tippe dort nochmal auf <strong>Kostenlos laden</strong>.', 'Oder such im App Store nach <strong>Jelly Fiesta</strong>.', 'Link kopieren', 'Schließen', 'Kopiert! Jetzt in Safari einfügen', 'Halte den Link gedrückt']
    : ['App Store not opening?', 'Tap the <strong>three dots</strong> or the <strong>arrow</strong> at the top right.', 'Choose <strong>Open in browser</strong>.', 'Tap <strong>Get it free</strong> again there.', 'Or search the App Store for <strong>Jelly Fiesta</strong>.', 'Copy link', 'Close', 'Copied! Now paste it in Safari', 'Press and hold the link'];
  window.JF_STORE = { de: de, android: /Android/i.test(ua) };
  var inapp = /musical_ly|BytedanceWebview|ByteLocale|TikTok|Instagram|FBAN|FBAV|Snapchat/i.test(ua), timer = 0;
  var d = document.createElement('dialog'); d.id = 'help';
  d.innerHTML = '<h3>' + T[0] + '</h3><ol><li>' + T[1] + '</li><li>' + T[2] + '</li><li>' + T[3] + '</li></ol><p>' + T[4] + '</p><button type="button" id="copy">' + T[5] + '</button><span class="url" id="url" hidden>' + URL_ + '</span><button type="button" class="plain" id="close">' + T[6] + '</button>';
  document.body.appendChild(d);
  if (/musical_ly|BytedanceWebview|ByteLocale|TikTok|Snapchat/i.test(ua) && !window.JF_STORE.android) document.querySelectorAll('a.get').forEach(function (a) { a.href = 'x-safari-' + URL_; });
  function stop() { clearTimeout(timer); }
  function show() { if (!document.hidden && !d.open) { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); } }
  document.addEventListener('click', function (e) { if (inapp && e.target.closest && e.target.closest('.get')) { stop(); timer = setTimeout(show, 2200); } });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); });
  window.addEventListener('pagehide', stop); window.addEventListener('blur', stop);
  d.querySelector('#close').addEventListener('click', function () { if (d.close) d.close(); else d.removeAttribute('open'); });
  d.querySelector('#copy').addEventListener('click', function () {
    var b = this; function ok() { b.textContent = T[7]; } function no() { d.querySelector('#url').hidden = false; b.textContent = T[8]; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(URL_).then(ok, no); else no();
  });
})();
