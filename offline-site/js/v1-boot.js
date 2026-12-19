(function () {
  try {
    var x = new XMLHttpRequest();
    x.open('GET', 'js/v1.pkg.js', false);
    x.overrideMimeType('text/plain; charset=x-user-defined');
    x.send(null);
    if (x.status !== 200 && x.status !== 0) throw new Error('HTTP ' + x.status);
    var s = x.responseText, n = s.length, b = new Uint8Array(n), i;
    for (i = 0; i < n; i++) b[i] = s.charCodeAt(i) & 0xff;
    var M = [0x57, 0x4d, 0x56, 0x31];
    for (i = 0; i < 4; i++) if (b[i] !== M[i]) throw new Error('magic mismatch');
    var KEY = "witmod-v1-0x5a";
    for (i = 4; i < n; i++) b[i] ^= KEY.charCodeAt((i - 4) % KEY.length);
    var src = new TextDecoder().decode(b.subarray(4));
    (0, eval)(src + '\n//# sourceURL=js/v1.pkg.js');
    window.__v1BootOk = true;
  } catch (e) {
    window.__v1BootErr = e && e.message ? e.message : String(e);
    if (window.console) console.error('[v1-boot]', e);
  }
})();
