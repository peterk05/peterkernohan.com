{
const hx = v => Arcade.kit.hex(v);
Arcade.add({
  id: 'fairy-lights', mod: 'EE302', name: 'Bit masks', tag: 'Read and write a field in a register', rounds: 4,
  idea: `<p>A <b>field</b> is a group of neighbouring bits in a register. The exam gives you a register and asks for pseudocode that reads the field, or changes it without altering any other bit.</p><p>MASK has a 1 in every bit of the field. <b>AND</b> with 0 clears a bit. <b>OR</b> with 1 sets a bit, and can never clear one, so clear the field first.</p><p><code>value = (REG &amp; MASK) &gt;&gt; lowest bit</code><br><code>REG = (REG &amp; ~MASK) | (value &lt;&lt; lowest bit)</code></p>`,
  make(n, B, api, r, k) {
    // fields from the PIC16F87x data sheet; FANCON is the made-up register the exam papers use
    const [R, w, lo, what] = [['T1CON', 2, 4, 'T1CKPS, the Timer1 prescaler select'], ['ADCON0', 2, 6, 'ADCS, the ADC clock select'], ['ADCON0', 3, 3, 'CHS, the ADC channel'], ['FANCON', 3, k.int(r, 1, 4), 'the fan speed']][n];
    const top = lo + w - 1, max = (1 << w) - 1, mask = max << lo;
    let reg = k.int(r, 0, 255), old = reg >> lo & max; if (!old) { reg |= 1 << lo; old = reg >> lo & max; }
    let val = k.int(r, 0, max); if (val === old) val = (val + 1) & max;
    const clr = reg & ~mask & 255, fin = clr | val << lo, forgot = reg | val << lo;
    k.el(B, 'p', 'ask', `<code>${R} = ${hx(reg)}</code>. Bits ${top} to ${lo} hold ${what}. Change this field to ${val} without changing any other bit.`);
    k.el(B, 'div', 'lab', `<span>${R}</span>`); k.bulbs(B, reg);
    let auto = null; const solve = () => auto && auto();
    const s1 = () => {
      k.el(B, 'p', 'ask', 'Set MASK: a 1 in every bit of the field. Tap a bit to change it.').style.marginTop = '14px';
      const m = k.bulbs(B, 0, () => api.hush());
      const b = k.button(B, 'Check mask', () => { if (m.get() === mask) { m.lock(); b.remove(); api.hush(); s2(); } else api.slip(`Count the bits from 0 on the right. Bits ${lo} to ${top} must be 1 and every other bit 0.`); });
      auto = () => { m.set(mask); b.click(); };
    };
    const s2 = () => {
      k.el(B, 'p', 'ask', `<code>${R} &amp; MASK</code> = <code>${k.bin(reg & mask)}</code>. What is <code>(${R} &amp; MASK) &gt;&gt; ${lo}</code>?`);
      auto = k.choose(B, Array.from({ length: max + 1 }, (_, i) => ({ t: i, ok: i === old, why: `The field reads <code>${k.bin(old, w)}</code>. The bits are worth ${w === 3 ? '4, 2, 1' : '2, 1'}.` })), api, s3, 'two');
    };
    const s3 = () => {
      k.el(B, 'p', 'ask', 'Which expression clears the field and leaves the other bits alone?');
      auto = k.choose(B, k.mix(r, [
        { t: `<code>${R} &amp; ~MASK</code>`, ok: 1 },
        { t: `<code>${R} &amp; MASK</code>`, why: `That gives <code>${k.bin(reg & mask)}</code>. It keeps the field and clears everything else.` },
        { t: `<code>${R} | MASK</code>`, why: `That gives <code>${k.bin(reg | mask)}</code>. It sets every bit of the field.` },
        { t: `<code>${R} | ~MASK</code>`, why: `That gives <code>${k.bin((reg | ~mask) & 255)}</code>. It sets every other bit.` }]), api, s4);
    };
    const s4 = () => {
      k.el(B, 'div', 'lab', `<span>${R} &amp; ~MASK</span>`); k.bulbs(B, clr);
      k.el(B, 'p', 'ask', `Now shift the new value, ${val}, up to the field. How many places?`);
      let sh = 0; const m = k.bulbs(B, val, null), c = k.el(B, 'p', 'mono', '');
      const say = () => { m.set(val << sh & 255); c.textContent = `${val} << ${sh}`; }; say();
      const box = k.el(B, 'div', 'opts two');
      k.button(box, '&lt;&lt; one more', () => { sh = Math.min(7, sh + 1); say(); }, 'quiet'); k.button(box, '&lt;&lt; one less', () => { sh = Math.max(0, sh - 1); say(); }, 'quiet');
      const b = k.button(box, 'Check shift', () => { if (sh === lo) { box.remove(); api.hush(); s5(); } else api.slip(`The field starts at bit ${lo}, so bit 0 of the value must move to bit ${lo}.`); });
      auto = () => { sh = lo; say(); b.click(); };
    };
    const s5 = () => {
      k.el(B, 'p', 'ask', `<code>${k.bin(clr)} | ${k.bin(val << lo)}</code>. What is ${R} now, in hex?`);
      const o = [{ t: hx(fin), ok: 1 }], add = (v, why) => { v &= 255; if (!o.some(x => x.t === hx(v))) o.push({ t: hx(v), why }); };
      add(forgot, 'That is the result if the old value is not cleared first.'); add(clr, 'That is the cleared register, before the new value is written.');
      add((fin << 4 | fin >> 4), 'The two halves are swapped. The left four bits are the first hex digit.'); add(fin ^ 1, 'Bit 0 is wrong. Read it again.'); add(fin ^ 16, 'Bit 4 is wrong. Read it again.');
      auto = k.choose(B, k.mix(r, o.slice(0, 4)), api, () => { k.bulbs(B, fin); api.win(`<b>${hx(fin)}</b> = <code>${k.bin(fin)}</code>. The field changed from ${old} to ${val} and no other bit changed.<br><code>MASK = ${hx(mask)}</code><br><code>${R} = (${R} &amp; ~MASK) | (${val} &lt;&lt; ${lo})</code><br>In the exam, write this line and show each step in binary.`); }, 'two');
    };
    s1(); return solve;
  }
});

const wave = (bits, names, bad) => {
  const w = 40, H = 30, L = 84; let d = `M0 ${H}H24`, x = 24, s = '';
  bits.forEach((b, i) => { const y = b ? H : L; if (bad && bad[i]) s += `<rect x="${x}" y="12" width="${w}" height="86" fill="#e0523a" opacity=".3"/>`; d += `V${y}H${x + w}`; s += `<path d="M${x} 14V98" stroke="currentColor" opacity=".2" stroke-dasharray="3 4"/><text x="${x + w / 2}" y="${b ? 24 : 78}" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">${b}</text><text x="${x + w / 2}" y="114" text-anchor="middle" font-size="13" fill="currentColor">${names ? names[i] : i + 1}</text>`; x += w; });
  d += `V${H}H${x + 24}`; return { svg: `${s}<path d="${d}" fill="none" stroke="#0b9a92" stroke-width="4" stroke-linejoin="round"/>`, W: x + 24 };
};
Arcade.add({
  id: 'down-the-wire', mod: 'EE302', name: 'Asynchronous serial', tag: 'UART frames, parity and data rate', rounds: 6,
  idea: `<p>There is no clock line, so both ends must be set to the same baud rate. The line idles at 1. A frame is a <b>start bit (0)</b>, the data bits from <b>b0 upwards</b>, an optional parity bit, then one or two <b>stop bits (1)</b>.</p><p>Even parity makes the total number of 1s in data plus parity even. Odd parity makes it odd.</p><p><code>9600, 8, E, 1</code> means 9600 bits per second, 8 data bits, even parity, 1 stop bit.</p>`,
  make(n, B, api, r, k) {
    const byte = k.int(r, 17, 238), par = ['N', 'E', 'O'][[0, 1, 2, 1, 2, 1][n]], stops = n === 2 || n === 5 ? 2 : 1, baud = k.pick(r, [9600, 19200, 38400]);
    const ones = k.bin(byte).split('1').length - 1, p = par === 'E' ? ones % 2 : 1 - ones % 2;
    const bits = [0], names = ['start']; for (let i = 0; i < 8; i++) { bits.push(byte >> i & 1); names.push('b' + i); }
    if (par !== 'N') { bits.push(p); names.push('parity'); } for (let i = 0; i < stops; i++) { bits.push(1); names.push('stop'); }
    const L = bits.length, fmt = `${baud}, 8, ${par}, ${stops}`, word = { N: 'no', E: 'even', O: 'odd' }[par];
    const pan = k.el(B, 'div'); let auto;
    const facts = `<br>${L} bits a byte, so ${baud} &divide; ${L} = <b>${Math.floor(baud / L)} bytes a second</b> at most.`;
    if (n % 2 === 0) {
      k.el(pan, 'p', 'ask', `Send <code>${k.hex(byte)}</code> = <code>${k.bin(byte)}</code> using <code>${fmt}</code>.`);
      k.el(pan, 'p', '', 'How many bits go down the wire for this one byte?');
      auto = k.choose(pan, [9, 10, 11, 12].map(x => ({ t: x, ok: x === L, why: `Add them up: 1 start + 8 data + ${par === 'N' ? 0 : 1} parity + ${stops} stop.` })), api, () => {
        k.el(pan, 'p', 'ask', 'Tap a slot to flip it between 1 and 0.'); const mine = bits.map(() => 1), box = k.el(pan, 'div', 'pan scroll');
        const draw = bad => { const v = wave(mine, bad ? names : null, bad), at = box.scrollLeft; box.innerHTML = `<svg viewBox="0 0 ${v.W} 122" style="min-width:${v.W}px;cursor:pointer" role="group" aria-label="Signal">${v.svg}${mine.map((b, i) => `<rect data-i="${i}" tabindex="0" role="button" aria-label="Slot ${i + 1}, now ${b}" x="${24 + i * 40}" y="0" width="40" height="122" fill="transparent"/>`).join('')}</svg>`; box.scrollLeft = at; };
        draw(); let done = false;
        const flip = e => { const i = e.target.dataset && e.target.dataset.i; if (i == null || done) return; mine[i] ^= 1; draw(); api.hush(); };
        box.onclick = flip; box.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const i = e.target.dataset.i; flip(e); const q = box.querySelector(`[data-i="${i}"]`); q && q.focus(); } };
        const b = k.button(pan, 'Send it', () => {
          const bad = mine.map((x, i) => x !== bits[i]), f = bad.indexOf(true);
          if (f < 0) { done = true; draw(bad); b.remove(); api.win(`Received <b>${k.hex(byte)}</b>. ${par === 'N' ? '' : `The data has ${ones} ones, so ${word} parity needs a ${p}.`}${facts}`); return; }
          draw(bad); const rev = [...Array(8)].every((_, i) => mine[1 + i] === (byte >> (7 - i) & 1));
          api.slip(f === 0 ? 'The start bit must be 0. That is what tells the receiver a byte is coming.' : f <= 8 ? (rev ? 'You sent it largest bit first. Read the binary from the right.' : `Data bit ${f - 1} is wrong. Slot 2 is the right-hand bit of the binary.`) : names[f] === 'parity' ? `The data has ${ones} ones. With ${word} parity the total, including this bit, must be ${word}.` : 'Stop bits are always 1.');
        });
        auto = () => { bits.forEach((x, i) => mine[i] = x); b.click(); };
      }, 'two');
    } else {
      const v = wave(bits);
      k.el(pan, 'p', 'ask', `This came in on <code>${fmt}</code>. Which byte is it?`);
      k.el(pan, 'div', 'pan scroll', `<svg viewBox="0 0 ${v.W} 122" style="min-width:${v.W}px" role="img" aria-label="Signal, slot by slot: ${bits.join(' ')}">${v.svg}</svg>`);
      k.el(pan, 'p', '', 'Set the received byte. Tap a bit to change it.'); const m = k.bulbs(pan, 0, () => api.hush());
      const b = k.button(pan, 'Decode', () => {
        const g = m.get(), rev = parseInt([...k.bin(byte)].reverse().join(''), 2);
        if (g === byte) { m.lock(); b.remove(); api.win(`<b>${k.hex(byte)}</b>. Slot 1 is the start bit, slots 2 to 9 are b0 to b7${par === 'N' ? '' : `, slot 10 is ${word} parity`}, and the rest is stop.${facts}`); }
        else api.slip(g === rev ? 'That is the mirror image. The first data bit to arrive is b0, on the right.' : 'Skip slot 1, the start bit. Slot 2 is b0, slot 3 is b1, and so on.');
      });
      auto = () => { m.set(byte); b.click(); };
    }
    return () => auto();
  }
});
}
