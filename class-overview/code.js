/* The result code: a student's progress as one short piece of text, made on the student's device (send.js) and read by the overview page (index.html).
   [MP1:...] holds the class, the day, the name the student typed and one state per skill (3 bits). No answers, no email address.
   It is not encrypted. The checksum only shows that a code was copied completely. */
window.CODE = (function () {
  'use strict';
  /* The place in this list is the place in the code. Only ever ADD new skills at the END; never remove, rename or reorder, or older codes are read wrongly.
     node _src/tests/class-overview.js checks that every skill of the knowledge web is in it. */
  const IDS = 'placeval compare decimals numline round estimate units time addsub tables division zeros smart bigadd bigmul longdiv decmul ops calculator situation missing patterns fraction mixed fraccomp fracadd fracof fracwhole fracdec percent pctcalc pctchange ratio ratiocalc scale area coord1 negline negadd negmul order fracsimp fracmul powers orderpow coord subst graph linear parab eq2 collect eqboth eqfrac intersect context multerms exp1 eqbr exp2 special factors fact1 prodsum roots rootest vertex howmany sqform sqbr zero eqfact eqps set0 cts xint abc disc method quadctx parabline shapes mirror builds readdata fracadd1 fracdiv lines distline angles angmeas tritypes quads circle construct reflect sym findx linrec vars freq mean wmean ratio1 scale1 percparts percwhole percchange charts pie datagraph lenunit speed perim areaunit triarea circ circarea volcub volunit linform grad2 linept line2 linetypes online trisum isotri quadsum quadprop polysum vertopp angbis calcang corr areapar areatrap prime lcm powlaw negexp rootorder rootsimp rootcalc rootden ten sci scicalc solids volprism volpyr volsphere volcomp coord3d skew cross views sight nets surf direct ratiotable sketch vform maxmin inverse hyper sqrtrel whichrel sample tree venn network listing prob probgrid relfreq ftree ptree atleast withrep without pyth leg griddist aux pythapp pythsolid converse ineq ineqgraph ineqctx simil simside areafac volfac provesim aa nested powvar explaw powpow negvar minusbr three rootvar fracvar fracvarmul repdec numtypes sets nthroot proofnum euclid fracexp perpbis altitude median incircle circumcircle rightsim s3060 trig exacttrig trigside trigangle slope trigaux trigsolid congruent defthm proof logic planes func findquad powfun transf transfh periodic frequency evenodd gradtypes interval avggrad param paramline twovar system perpline midpoint circeq quadineq poweq rooteq rateq reltab conting stem mislead group central groupmean spread boxplot scatter urn probdist multiplier multback multrep geomean growfac linexp expform expperiod expgraph expeq exptrial'.split(' ');
  const CLASSES = ['1HVT', '2HT', '2VT', '3HT', '3VT'], DAY0 = Date.UTC(2026, 0, 1), DAY = 864e5;
  /* states: 0 nothing yet, 1 started, 2-4 level 1-3 reached, 5 mastered, 6 stuck, 7 half (a skill that builds on it is mastered) */
  const S = { NONE: 0, START: 1, L1: 2, L2: 3, L3: 4, DONE: 5, STUCK: 6, HALF: 7 };
  const sum = b => { let x = 1, y = 0; for (const v of b) { x = (x + v) % 251; y = (y + x) % 251; } return [x, y]; };
  const today = () => { const d = new Date(); return Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - DAY0) / DAY); };
  const tidy = s => String(s).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();

  function encode({ name, cls, states, day = today() }) {
    let n = new TextEncoder().encode(tidy(name)); while (n.length > 60) n = new TextEncoder().encode(Array.from(new TextDecoder().decode(n)).slice(0, -1).join(''));
    const bits = new Uint8Array(Math.ceil(IDS.length * 3 / 8));
    IDS.forEach((id, i) => { const v = states[id] || 0; for (let k = 0; k < 3; k++) if (v >> k & 1) bits[(i * 3 + k) >> 3] |= 1 << ((i * 3 + k) & 7); });
    const b = [CLASSES.indexOf(cls), day >> 8, day & 255, n.length, ...n, IDS.length >> 8, IDS.length & 255, ...bits];
    return '[MP1:' + btoa(String.fromCharCode(...b, ...sum(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '') + ']';
  }
  function decode(code) {
    const t = code.replace(/^\[MP1:|\]$/g, '').replace(/[^\w-]/g, '');   // mail programs may break the code over lines or put > in front
    let b; try { b = Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)); } catch (e) { return null; }
    if (b.length < 9) return null;
    const body = b.slice(0, -2), c = sum(body), cls = CLASSES[b[0]], len = b[3], at = 6 + len, n = b[4 + len] << 8 | b[5 + len];
    if (c[0] !== b[b.length - 2] || c[1] !== b[b.length - 1] || !cls || body.length !== at + Math.ceil(n * 3 / 8)) return null;
    const states = {}, bit = i => b[at + (i >> 3)] >> (i & 7) & 1;
    for (let i = 0; i < Math.min(n, IDS.length); i++) { const v = bit(i * 3) | bit(i * 3 + 1) << 1 | bit(i * 3 + 2) << 2; if (v) states[IDS[i]] = v; }
    const day = b[1] << 8 | b[2];
    return { name: tidy(new TextDecoder().decode(b.slice(4, 4 + len))) || '?', cls, day, date: new Date(DAY0 + day * DAY), states, code: '[MP1:' + t + ']' };
  }
  /* every code in a pasted text (whole emails are fine) */
  function find(text) {
    const good = [], all = String(text).match(/\[MP1:[^\]]*\]?/g) || [];
    all.forEach(c => { const r = c.endsWith(']') && decode(c); if (r) good.push(r); });
    return { good, bad: all.length - good.length };
  }

  /* Stuck: not mastered, and two of the last five questions failed. In the web that is counted per skill. The practice site counts per
     learning goal, so there one of the skill's own question types must have gone wrong too. */
  const read = k => { try { const o = JSON.parse(localStorage.getItem(k) || 'null'); return o && typeof o === 'object' ? o : {}; } catch (e) { return {}; } };
  const failing = r => Array.isArray(r) && r.slice(-5).filter(w => w === 0).length >= 2;
  function stuck(id) {
    if (KWS[id].p.some(p => Object.values(read('kweb-p|' + id + '|' + p.c).res || {}).some(failing))) return true;
    return ((window.KWL || {})[id] || []).some(([, key, goals, gens]) => {
      const o = read(key), G = o.gen || {};
      return goals.some(g => failing((o.res || {})[g])) && gens.some(g => G[g] && (G[g][0].every(n => !n) || G[g][1].some((n, v) => n > G[g][0][v])));
    });
  }
  /* the states on this device; needs skills.js, links.js and mastery.js of the knowledge web */
  function states() {
    KWM.fresh(); const known = KWM.known(k => KWS[k].n.map(n => n[0])), out = {};
    for (const id in KWS) {
      const own = KWM.best(id, KWS[id].p.map(p => p.c)), m = KWM.merge(own, known[id]);
      const v = m && m.d ? S.DONE : stuck(id) ? S.STUCK : !m ? 0 : m.half ? S.HALF : S.START + Math.min(3, m.l || 0);
      if (v) out[id] = v;
    }
    return out;
  }
  return { IDS, CLASSES, S, encode, decode, find, states };
})();
