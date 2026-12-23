/* "Send my progress to my teacher" on the home page: makes the result code and opens an email with it. Nothing leaves the device until the student sends that email.
   OFF until the school agrees and the address is known: fill in TO, then set ON to true. */
window.SEND = { ON: false, TO: 'teacher@example.org' };
(function () {
  'use strict';
  if (!SEND.ON) return;
  const base = document.currentScript.src.replace(/class-overview\/send\.js.*$/, ''), $ = s => document.querySelector(s);
  const get = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = base + src; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.appendChild(s); });
  document.head.insertAdjacentHTML('beforeend', `<style>
.sendb{font:inherit;font-weight:700;display:block;margin:14px auto 0;padding:10px 18px;border-radius:12px;border:2px solid var(--brand);background:var(--card);color:var(--brand);cursor:pointer}.sendb:hover{background:var(--brand2)}
#send{border:0;border-radius:14px;padding:20px;max-width:440px;width:calc(100% - 24px);color:var(--ink);font-size:17px}#send::backdrop{background:rgba(16,18,46,.6)}
#send h2{margin:0 0 8px;font-size:22px}#send p{margin:8px 0}#send label{display:block;font-weight:700;margin-top:10px}#send small{color:var(--mut);font-size:14px;font-weight:400}
#send input,#send select{font:inherit;width:100%;padding:8px 10px;border:2px solid var(--line);border-radius:10px;background:#fff;color:inherit}
#send .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}#send .row>*{font:inherit;font-weight:700;padding:9px 14px;border-radius:10px;border:2px solid var(--brand);background:#fff;color:var(--brand);cursor:pointer;text-decoration:none}#send .row>.main{background:var(--brand);color:#fff}
#send .err{color:#b3261e;font-weight:700}#send :focus-visible{outline:3px solid #ffb300;outline-offset:1px}</style>`);
  const note = $('.note');
  note.textContent = 'Your progress is saved in this browser on this device. Nothing is sent, unless you email it to your teacher yourself.';
  note.insertAdjacentHTML('beforebegin', '<button type="button" class="sendb">✉ Send my progress to my teacher</button>');
  document.body.insertAdjacentHTML('beforeend', `<dialog id="send" aria-labelledby="sendt"><form novalidate><h2 id="sendt">Send my progress</h2>
<p>This makes an email to your teacher with a code. The code holds your name, your class and how far you are with each skill. It does not hold your answers.</p>
<label>First name and first letter of your last name<input id="sendn" maxlength="30" autocomplete="off" placeholder="Sam V"></label>
<label>Class<select id="sendc"></select></label>
<p class="err" role="alert"></p><p><small>Only the practice you did on this device and in this browser is counted.</small></p>
<div class="row"><button type="submit" class="main">Open the email</button><button type="button" id="sendy">Copy the text</button><button type="button" id="sendx">Close</button></div>
<p id="sendm" role="status"></p></form></dialog>`);
  const dlg = $('#send'), err = t => { $('#send .err').textContent = t; };
  const ready = async () => { for (const [k, f] of [['KWS', 'knowledge-web/skills.js'], ['KWL', 'knowledge-web/links.js'], ['KWM', 'knowledge-web/mastery.js'], ['CODE', 'class-overview/code.js']]) if (!window[k]) await load(f); };
  let loading = null;
  $('.sendb').onclick = async () => {
    err(''); $('#sendm').textContent = '';
    try { await (loading = loading || ready()); } catch (e) { loading = null; $('.sendb').textContent = '✉ That did not load. Check your internet and try again'; return; }
    $('.sendb').textContent = '✉ Send my progress to my teacher';
    const on = $('.tab[aria-pressed="true"]');
    $('#sendc').innerHTML = CODE.CLASSES.map(c => '<option' + (on && on.textContent === c ? ' selected' : '') + '>' + c + '</option>').join('');
    $('#sendn').value = get('mp-send-name'); dlg.showModal();
  };
  function mail() {
    const name = $('#sendn').value.trim(), cls = $('#sendc').value, st = CODE.states();
    if (!name) { err('Type your name first.'); $('#sendn').focus(); return null; }
    if (!Object.keys(st).length) { err('There is no practice on this device yet. Do some questions first.'); return null; }
    err(''); put('mp-send-name', name);
    return { subject: 'Maths progress ' + cls + ' ' + name, body: 'My maths progress. Do not change the code.\r\n\r\n' + CODE.encode({ name, cls, states: st }) + '\r\n' };
  }
  $('#send form').onsubmit = e => {
    e.preventDefault(); const m = mail(); if (!m) return;
    $('#sendm').textContent = 'Now press Send in your email. No email opened? Press "Copy the text" and mail it to ' + SEND.TO + '.';
    location.href = 'mailto:' + SEND.TO + '?subject=' + encodeURIComponent(m.subject) + '&body=' + encodeURIComponent(m.body);
  };
  $('#sendy').onclick = async () => {
    const m = mail(); if (!m) return;
    try { await navigator.clipboard.writeText(m.body); $('#sendm').textContent = 'Copied. Paste it in an email to ' + SEND.TO + '.'; }
    catch (e) { $('#sendm').textContent = 'Copy this text and mail it to ' + SEND.TO + ': ' + m.body; $('#sendm').style.wordBreak = 'break-all'; }
  };
  $('#sendx').onclick = () => dlg.close();
})();
