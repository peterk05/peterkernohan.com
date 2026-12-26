// Moving pictures for embedded systems
{
const { Y, G, R, B, V, K, W, I, S, N, at, mid, t, r, c, l, shape, arrow, box, bits, plot } = Arcade.P, see = Arcade.see;

// ---- bit masks: 10110101, bits 4 to 2, from 5 to 2
{
  const X = 20, w = 40, inF = i => i >= 3 && i <= 5, heads = [...'76543210'].map((b, i) => t(X + i * w + 20, 22, b, { z: 13, c: S })).join('');
  const row = (y, s, col, o) => bits(X, y, s, w, col, o), fld = i => inF(i) && Y, lab = (y, s, o) => t(X, y, s, { a: 'start', z: 13, c: S, o });
  const drop = (p, s) => [...s].map((b, i) => { const q = at(p, .25 + i * .06, .55 + i * .06); return q ? bits(X + i * w, mid(136, 190, q), b, w, () => inF(i) && Y, { o: q }) : ''; }).join('');
  see('fairy-lights', 226, [
    ['An 8-bit register. Bits 4 to 2 (yellow) are one <b>field</b>. It holds 101, which is 5. The task: write <b>2</b> to the field without changing any other bit.', p => heads + row(30, '10110101', fld) + r(X + 3 * w - 3, 26, 3 * w + 6, 38, 'none', { s: R, w: 3, o: p }) + t(X + 4.5 * w, 88, 'field = 101 = 5', { o: p })],
    ['Using OR alone fails. <b>OR can set a bit but never clear one.</b> 101 | 010 = 111, so the field becomes 7, not 2.', p => heads + row(30, '10110101', fld) + lab(102, 'OR with 2 moved up two places') + row(108, '00001000', fld) + lab(184, 'result', at(p, .2, .4)) + drop(p, '10111101') + t(X + 4.5 * w, 222 + 14, '', {})],
    ['So clear the field first. <b>MASK</b> has a 1 in every bit of the field: 0x1C. ~MASK has 0s in the field and 1s everywhere else.', p => { const q = at(p, .4, .9), flip = q > .5; return heads + row(30, '10110101', fld) + lab(102, flip ? '~MASK' : 'MASK') + `<g transform="translate(0 ${123 * (1 - Math.abs(1 - 2 * q))}) scale(1 ${Math.abs(1 - 2 * q)})">${row(108, flip ? '11100011' : '00011100', fld)}</g>`; }],
    ['REG &amp; ~MASK. AND with 1 keeps a bit and AND with 0 clears it. The field is now 000 and the other bits are <b>unchanged</b>.', p => heads + row(30, '10110101', fld) + lab(102, 'AND with ~MASK') + row(108, '11100011', fld) + lab(184, 'result', at(p, .2, .4)) + drop(p, '10100001')],
    ['The value 2 is 010 in bits 2 to 0. <b>Shift it left by 2</b>, the lowest bit number of the field, to line it up.', p => heads + row(30, '10100001', fld) + lab(102, `2 &lt;&lt; ${Math.round(2 * at(p, .2, .9))}`) + row(108, '        ', i => 0) + bits(X + mid(5, 3, at(p, .2, .9)) * w, 108, '010', w, () => Y)],
    ['OR it in. The field was 000, so it now holds the new value. <b>REG = (REG &amp; ~MASK) | (2 &lt;&lt; 2)</b>', p => heads + row(30, '10100001', fld) + lab(102, 'OR with 2 &lt;&lt; 2') + row(108, '00001000', fld) + lab(184, 'result', at(p, .2, .4)) + drop(p, '10101001')],
    [v => `Change the value written. Only the field changes. REG = ${Arcade.kit.hex(0xA1 | v << 2)}.`, (p, v) => heads + row(30, '10100001', fld) + lab(102, `OR with ${v} &lt;&lt; 2`) + row(108, Arcade.kit.bin(v << 2), fld) + lab(184, 'result') + row(190, Arcade.kit.bin(0xA1 | v << 2), fld), [0, 7, 1, 2, 'Number to store']]
  ]);
}

// ---- a serial frame: 0x53 at 9600, 8, E, 1
{
  const data = '11001010', all = '0' + data + '0' + '1', x0 = 34, w = 26, hi = 92, lo = 142, y = b => b === '1' ? hi : lo, names = ['start', ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => 'b' + i), 'par', 'stop'];
  const wire = n => { const pts = [[8, hi], [x0, hi]]; for (let i = 0; i < Math.ceil(n); i++) { const e = x0 + Math.min(i + 1, n) * w; pts.push([x0 + i * w, y(all[i])], [e, y(all[i])]); } if (n >= 11) pts.push([356, hi]); return l(pts, B, 4); };
  const marks = n => names.slice(0, Math.floor(n)).map((s, i) => t(x0 + (i + .5) * w, 168, s, { z: 12, c: S }) + t(x0 + (i + .5) * w, all[i] === '1' ? 84 : 134, all[i], { m: 1 })).join('');
  const grid = Array.from({ length: 12 }, (_, i) => l([[x0 + i * w, 72], [x0 + i * w, 154]], N, 1, { d: '3 4' })).join('');
  const byte = n => t(8, 32, 'Byte 0x53', { a: 'start', z: 14 }) + bits(110, 12, '01010011', 30, i => 7 - i < n && Y);
  see('down-the-wire', 184, [
    ['There is one data line and <b>no clock line</b>. When nothing is being sent, the line idles at 1.', p => l([[8, hi], [mid(8, 356, p), hi]], B, 4) + t(180, 120, 'idle', { c: S })],
    ['The <b>start bit is always 0</b>. The receiver times every later bit from this falling edge.', p => grid + wire(p) + marks(p) + byte(0)],
    ['Now the byte goes out, <b>smallest bit first</b>. Read the byte from its right-hand end: 1, 1, 0, 0, 1, 0, 1, 0.', p => grid + wire(1 + 8 * p) + marks(1 + 8 * p) + byte(8 * p), null, 4200],
    ['Next is <b>parity</b>. The data has four 1s. Even parity wants an even total and four is already even, so send 0. Odd parity would send 1.', p => grid + wire(9 + p) + marks(9 + p) + byte(8) + t(230, 62, 'four 1s', { o: p, z: 14 })],
    ['Last is the <b>stop bit</b>, always 1, and then the line is idle. That is 11 bits for one byte, so 9600 baud gives 9600 &divide; 11 = <b>872</b> whole bytes per second.', p => grid + wire(10 + p) + marks(10 + p) + byte(8)],
    [v => `The receiver samples the <b>middle</b> of each bit, timed from the start bit. Its clock is ${v}% slow. ${v < 5 ? 'Every sample is still inside the right bit.' : 'The samples drift, and the last one misses the stop bit.'} The limit used in the exam is 0.5 &divide; 11 = 4.5% at most.`, (p, v) => grid + wire(11) + marks(11) + all.split('').map((b, i) => { const q = (i + .5) * (1 + v / 100), ok = Math.floor(q) === i; return q * w + x0 < 356 ? c(x0 + q * w, y(all[Math.floor(q)] || '1'), 5, ok ? Y : R, { s: K, w: 1.5 }) + l([[x0 + q * w, 60], [x0 + q * w, 68]], ok ? I : R, 3) : ''; }).join('') + t(180, 48, v < 5 ? 'All 11 bits read correctly' : 'Stop bit missed: framing error', { c: v < 5 ? I : 'var(--bad)' }), [0, 8, 1, 0, 'Clock error, %']]
  ]);
}

// ---- timers
{
  const x0 = 46, xe = 346, top = 40, bot = 176, Yv = n => bot - (bot - top) * n / 256;
  const ax = s => l([[x0, top - 14], [x0, bot], [xe, bot]], I, 2) + l([[x0, top], [xe, top]], R, 2, { d: '5 5' }) + t(x0 - 6, top + 5, '256', { a: 'end', z: 13 }) + t(x0 - 6, bot + 4, '0', { a: 'end', z: 13 }) + t(xe, bot + 18, 'time', { a: 'end', z: 13, c: S }) + (s || '');
  const saw = (from, topv, len, p) => { const pts = []; let x = x0; const end = x0 + 300 * p; while (x < end - .01) { const e = Math.min(x + len, end); pts.push([x, Yv(from)], [e, Yv(from + (topv - from) * (e - x) / len)]); x = e; } return l(pts, G, 4); };
  const flag = (x, o = 1) => l([[x, top], [x, top - 24]], I, 2, { o }) + shape([[x, top - 24], [x + 17, top - 18], [x, top - 12]], R, { o });
  see('tick-tock', 200, [
    ['A timer is a counter that goes up by one on every tick. When an 8-bit timer passes 255 it <b>overflows to 0 and sets its interrupt flag</b>.', p => ax(saw(0, 256, 210, p) + flag(x0 + 210, at(p, .68, .74))), null, 2600],
    ['From 0 it takes 256 ticks to overflow. For 200 ticks, load TMR0 with 256 &minus; 200 = <b>56</b>. It must be reloaded after every overflow.', p => ax(saw(0, 256, 210, 1).replace('<polyline', '<polyline opacity=".25"') + l([[x0, Yv(56)], [x0 + 164 * p, Yv(56 + 200 * p)]], G, 4) + c(x0, Yv(56), 6, Y, { s: K }) + t(x0 + 12, Yv(56) + 22, 'start at 56', { a: 'start', z: 14 }) + flag(x0 + 164, at(p, .95, 1))), null, 2000],
    ['Timer2 counts up from 0 to the value in <b>PR2</b>, then resets to 0 in hardware. No reload is needed, so no ticks are lost.', p => ax(l([[x0, Yv(199)], [xe, Yv(199)]], Y, 3) + t(xe, Yv(199) - 7, 'PR2 = 199', { a: 'end', z: 14 }) + saw(0, 199, 100, p) + [1, 2, 3].map(i => flag(x0 + i * 100 - 2, at(p, i / 3 - .02, i / 3))).join('')), null, 2600],
    ['Why 199 and not 200? Because 0 counts as well. From 0 to 4 is <b>five</b> ticks. So for N ticks, PR2 = N &minus; 1.', p => [0, 1, 2, 3, 4].map(i => box(30 + i * 62, 70, 52, 46, '' + i, at(p, i / 5, i / 5 + .1) ? G : 'none', { z: 22, s: G, c: at(p, i / 5, i / 5 + .1) ? W : I }) + t(56 + i * 62, 142, 'tick ' + (i + 1), { z: 13, c: S, o: at(p, i / 5, i / 5 + .1) })).join('') + t(180, 44, 'PR2 = 4 gives 5 ticks')],
    [v => { const q = [1, 4, 16][v], n = 800 / q; return `The <b>prescaler</b> makes each tick longer. You want 200 &micro;s with a 16 MHz clock. At 1:${q} a tick is ${.25 * q} &micro;s, so N = ${n}. ${n > 256 ? 'That is more than 256, so it does not fit.' : q === 4 ? '<b>It fits, with the finest usable tick. Best choice.</b>' : 'It fits, but the tick is longer, so the error can be larger.'}`; }, (p, v) => { const q = [1, 4, 16][v], n = 800 / q, w = 300 / 800 * q, m = n > 256 ? 256 : n; return t(180, 26, '200 &micro;s wanted') + arrow(180, 38, 30, 38, I, 2) + arrow(180, 38, 330, 38, I, 2) + Array.from({ length: Math.ceil(n / (q === 1 ? 16 : q === 4 ? 4 : 1)) }, (_, i) => { const g = q === 1 ? 16 : q === 4 ? 4 : 1; return r(30 + i * w * g, 60, w * g - 1, 40, i * g < 256 ? G : 'none', { x: 1, s: i * g < 256 ? 'none' : R, w: 1 }); }).join('') + t(180, 128, n > 256 ? 'Counter is full after 64 &micro;s' : `${n} ticks fill it`) + t(180, 150, `prescaler 1:${q}`, { c: S, z: 14 }) + t(180, 172, q === 1 ? 'each block is 16 ticks' : q === 4 ? 'each block is 4 ticks' : 'each block is 1 tick', { c: S, z: 13 }); }, [0, 2, 1, 0, 'Prescaler 1, 4 or 16']]
  ]);
}

// ---- address decoding: 8 lines, RAM at 0x40 to 0x4F
{
  const X = 36, w = 40, h2 = v => Arcade.kit.hex(v), b8 = v => Arcade.kit.bin(v), heads = [7, 6, 5, 4, 3, 2, 1, 0].map((b, i) => t(X + i * w + 20, 22, 'A' + b, { z: 13, c: S })).join('');
  const chip = (x, s, rg, on) => box(x, 112, 96, 56, s, on ? Y : 'none', { s: on ? K : N, c: on ? K : I, z: 15 }) + t(x + 48, 188, rg, { z: 12, c: S });
  const bars = (y, o) => [0, 2, 3].map(i => l([[X + i * w + 7, y], [X + i * w + 33, y]], I, 2.5, { o })).join('');
  see('right-door', 200, [
    ['The CPU puts 0x47 on the address bus. <b>Every</b> device sees it, but only the one whose range contains it may respond. Here that is the RAM.', p => box(130, 8, 100, 34, 'CPU: 0x47', B, { z: 14 }) + l([[60, 74], [300, 74]], I, 4) + arrow(180, 42, 180, 74, I, 4, at(p, 0, .3)) + [60, 180, 300].map(x => arrow(x, 74, x, 110, I, 3, at(p, .3, .6))).join('') + chip(12, 'UART', '0x30 to 0x37', 0) + chip(132, 'RAM', '0x40 to 0x4F', p > .7) + chip(252, 'ADC', '0x80 to 0x83', 0)],
    ['To find the RAM\'s chip select logic, write its <b>first and last</b> address in binary, one above the other.', p => heads + bits(X, 34, b8(0x40), w, () => 0, { o: at(p, 0, .4) }) + bits(X, 76, b8(0x4F), w, () => 0, { o: at(p, .4, .8) }) + t(16, 55, '40', { z: 13 }) + t(16, 97, '4F', { z: 13 })],
    ['A3 to A0 <b>change</b>. They select a byte inside the RAM, so they are not part of the chip select.', p => heads + bits(X, 34, b8(0x40), w, i => i < 4 && G) + bits(X, 76, b8(0x4F), w, i => i < 4 && G) + t(16, 55, '40', { z: 13 }) + t(16, 97, '4F', { z: 13 }) + l([[X + 4 * w + 4, 110], [X + 4 * w + 4 + 152 * p, 30]], R, 5) + t(X + 6 * w, 134, 'select the byte', { z: 14, o: p }) + t(X + 2 * w, 134, 'select the device', { z: 14, o: p })],
    ['A7 to A4 are <b>fixed</b> at 0100. A fixed 1 is written A and a fixed 0 is written with a bar. AND them, and the result is 1 only for addresses in the RAM.', p => heads + bits(X, 34, b8(0x40), w, i => i < 4 && G) + bits(X, 76, b8(0x4F), w, i => i < 4 && G) + [7, 6, 5, 4].map((a, i) => t(X + i * w + 20, 140, 'A' + a, { z: 17, o: at(p, i * .2, i * .2 + .2) })).join('') + bars(122, at(p, .7, .8)) + [0, 1, 2].map(i => t(X + (i + 1) * w, 139, '&middot;', { z: 20, o: at(p, .8, 1) })).join('') + t(X, 176, 'Check: 8 lines &minus; 4 that change = 4 terms', { a: 'start', z: 14, o: at(p, .8, 1) })],
    [v => `Change the address. ${v >> 4 === 4 ? '<b>All four fixed bits match, so the RAM is selected.</b>' : 'At least one fixed bit is wrong, so the RAM is not selected.'} If the chip select is active-low, put one more bar over the whole thing.`, (p, v) => heads + bits(X, 34, b8(v), w, i => i < 4 && (b8(v)[i] === '0100'[i] ? G : R)) + t(16, 55, h2(v).slice(2), { z: 13 }) + [7, 6, 5, 4].map((a, i) => t(X + i * w + 20, 92, 'A' + a, { z: 15 })).join('') + bars(76) + box(130, 120, 100, 56, 'RAM', v >> 4 === 4 ? Y : 'none', { s: v >> 4 === 4 ? K : N, c: v >> 4 === 4 ? K : I }), [0x3A, 0x55, 1, 0x3E, 'Address on the bus']]
  ]);
}

// ---- ADC
{
  const top = 24, bot = 184, ladder = (n, a, b, o = 1, x = 120) => { const y = v => bot - (bot - top) * v / 4; return l([[x, y(a)], [x, y(b)]], I, 4, { o }) + l([[x + 90, y(a)], [x + 90, y(b)]], I, 4, { o }) + Array.from({ length: n + 1 }, (_, i) => l([[x, y(a + (b - a) * i / n)], [x + 90, y(a + (b - a) * i / n)]], i === n ? N : I, n > 16 ? 1 : 2, { o })).join(''); };
  const y = v => bot - (bot - top) * v / 4, num = (n, a, b) => Array.from({ length: n }, (_, i) => t(224, y(a + (b - a) * (i + .5) / n) + 5, i, { z: 12, c: S, a: 'start' })).join('');
  const ends = (a, b) => t(110, y(b) + 5, b + ' V', { a: 'end', z: 14 }) + t(110, y(a) + 5, a + ' V', { a: 'end', z: 14 });
  see('voltage-ladder', 206, [
    ['A 3-bit ADC with V<sub>REF&minus;</sub> = 0 V and V<sub>REF+</sub> = 4 V. The range is divided into 2<sup>3</sup> = <b>8 steps</b>, codes 0 to 7.', p => `<g opacity="${p}">${ladder(8, 0, 4) + num(8, 0, 4) + ends(0, 4)}</g>`],
    ['One step is (4 &minus; 0) &divide; 8 = 0.5 V. An input of <b>2.8 V</b> is 2.8 &divide; 0.5 = 5.6 steps, so the code is <b>5</b>. Always round down.', p => ladder(8, 0, 4) + num(8, 0, 4) + ends(0, 4) + r(122, y(2.5) - 19, 86, 18, Y, { x: 0, o: at(p, .7, 1) * .8 }) + c(165, mid(y(2.8), y(2.5), at(p, .5, .9)), 8, R) + t(260, y(2.8), '2.8 V', { a: 'start' }) + t(260, y(2.8) + 20, 'reads 5', { a: 'start', o: at(p, .8, 1), z: 14 }), null, 1900],
    ['With more bits, each step is smaller. The input is still 2.8 V, but 5 bits give a step of 0.125 V and a code of 22. Ten bits would give 1024 steps.', p => ladder(32, 0, 4, at(p, .2, .8)) + ladder(8, 0, 4, 1 - at(p, .2, .8)) + ends(0, 4) + c(165, y(2.8), 7, R) + t(228, y(2.8) + 5, '5 bits: reads 22', { a: 'start', z: 14, o: p })],
    ['Or keep 3 bits and <b>change the references</b>. If the signal only covers 2 V to 4 V, set V<sub>REF&minus;</sub> = 2 V. The step is now 0.25 V, so the resolution is twice as good.', p => { const a = mid(0, 2, p); return l([[165, y(0)], [165, y(4)]], N, 2, { d: '4 5' }) + ladder(8, a, 4) + ends(+a.toFixed(1), 4) + num(8, a, 4) + c(165, y(2.8), 7, R) + t(260, y(2.8) + 5, '2.8 V', { a: 'start', z: 14 }); }],
    [v => { const n = Math.min(7, Math.floor(v / .5 + 1e-9)); return `${v.toFixed(1)} V &divide; 0.5 = ${(v / .5).toFixed(1)}, so the number is <b>${n}</b>. Going back, ${n} means at least ${(n * .5).toFixed(1)} V.`; }, (p, v) => { const n = Math.min(7, Math.floor(v / .5 + 1e-9)); return ladder(8, 0, 4) + num(8, 0, 4) + ends(0, 4) + r(122, y(n * .5) - 19, 86, 18, Y, { x: 0, o: .8 }) + c(165, y(v), 8, R) + t(250, y(v) + 5, v.toFixed(1) + ' V', { a: 'start' }); }, [0, 3.9, .1, 1.2, 'Input voltage']]
  ]);
}

// ---- I2C read
{
  const C = B, D = O2 => '#0b7a75', seg = (x, y, w, s, col, o = 1) => box(x, y, w, 34, s, col, { z: 13, x: 4, o });
  const a = [['S', 22, B], ['address', 74, B], ['W', 24, B], ['ACK', 38, G], ['register', 74, B], ['ACK', 38, G], ['P', 22, B]], b = [['S', 20, B], ['address', 64, B], ['R', 22, B], ['ACK', 37, G], ['data', 44, G], ['ACK', 37, B], ['data', 44, G], ['NACK', 46, B], ['P', 20, B]];
  const lay = (q, y, n) => { let x = 6; return q.map(([s, w, col], i) => { const e = seg(x, y, w - 2, s, col, at(n, i, i + 1)); x += w; return e; }).join(''); };
  const key = r(8, 6, 14, 14, B) + t(28, 18, 'controller sends', { a: 'start', z: 13 }) + r(180, 6, 14, 14, G) + t(200, 18, 'peripheral sends', { a: 'start', z: 13 });
  see('walkie-talkie', 190, [
    ['SDA and SCL are shared by every device. The controller sends <b>START</b>, then a 7-bit address and a R/W bit. Only the device with that address responds.', p => [40, 140, 240].map((x, i) => box(x, 120, 80, 44, ['sensor|0x48', 'clock|0x68', 'memory|0x50'][i], i === 1 && p > .7 ? Y : 'none', { s: N, c: i === 1 && p > .7 ? K : I, z: 13 }) + l([[x + 40, 72], [x + 40, 118]], I, 2)).join('') + box(120, 8, 120, 34, 'controller', B) + l([[180, 42], [180, 72]], I, 2) + l([[20, 72], [340, 72]], I, 4) + t(330, 62, '0x68?', { a: 'end', o: at(p, .2, .5) })],
    ['Operation 1: write the <b>register number</b>. The R/W bit is W because the controller is sending. The peripheral <b>ACKs</b> each byte.', p => key + t(8, 52, 'Operation 1: write the register number', { a: 'start', z: 14 }) + lay(a, 60, 7 * p), null, 3000],
    ['Operation 2: START again, the same address, with <b>R</b>. Now the peripheral sends the data and the controller sends the ACKs.', p => key + t(8, 52, 'Operation 1: write the register number', { a: 'start', z: 14 }) + lay(a, 60, 9) + t(8, 122, 'Operation 2: read', { a: 'start', z: 14 }) + lay(b, 130, 6 * p), null, 3000],
    ['After the <b>last</b> byte the controller sends a <b>NACK</b>, then STOP. That completes a two-byte register read.', p => key + t(8, 52, 'Operation 1: write the register number', { a: 'start', z: 14 }) + lay(a, 60, 9) + t(8, 122, 'Operation 2: read', { a: 'start', z: 14 }) + lay(b, 130, 6 + 3 * p), null, 1800],
    [v => { const n = 19 + 1 + 9 * (1 + v); return `Count the bits. Start and stop are &frac12; each, and every byte with its ACK is 9. Operation 1 is 19. Operation 2 is 1 + 9 &times; ${1 + v} = ${1 + 9 * (1 + v)}. Total <b>${n} bits</b>, so ${n * 10} &micro;s at 100 kHz.`; }, (p, v) => t(8, 24, 'Op 1', { a: 'start', z: 14 }) + [0, 1].map(i => box(74 + i * 58, 6, 54, 30, '9', B)).join('') + t(200, 26, '+ 1 = 19', { a: 'start' }) + t(8, 74, 'Op 2', { a: 'start', z: 14 }) + Array.from({ length: v + 1 }, (_, i) => box(74 + i % 5 * 56, 56 + 38 * (i / 5 | 0), 52, 30, '9', i ? G : B)).join('') + t(74, 160, `+ 1 = ${1 + 9 * (1 + v)}`, { a: 'start' }) + t(8, 182, 'blue: address or register byte. green: data byte', { a: 'start', z: 12, c: S }), [1, 6, 1, 2, 'Data bytes']]
  ]);
}

// ---- hysteresis
{
  const X = u => 16 + 330 * u, Yv = v => 120 - (v - 1.2) * 38, clean = u => 1.5 + 2 * Math.sin(Math.PI * u), wob = u => .29 * Math.sin(u * 83), sig = u => clean(u) + wob(u);
  const out = (fn, hi, lo) => { let s = 0, n = 0; const pts = []; for (let i = 0; i <= 660; i++) { const v = fn(i / 660), o = s; if (!s && v > hi) s = 1; else if (s && v < lo) s = 0; if (o !== s) { n++; pts.push([X(i / 660), o ? 150 : 176]); } pts.push([X(i / 660), s ? 150 : 176]); } return [pts, n]; };
  const part = (pts, p) => pts.slice(0, Math.max(2, Math.ceil(pts.length * p))), ln = (v, s) => l([[16, Yv(v)], [346, Yv(v)]], R, 2, { d: '6 4' }) + t(346, Yv(v) - 5, s, { a: 'end', z: 13 });
  const pic = (fn, hi, lo, p) => l(part(plot(fn, 0, 1, X, Yv, 330), p), B, 2.5) + l(part(out(fn, hi, lo)[0], p), G, 3.5) + t(16, 200, 'output', { a: 'start', z: 13, c: S });
  see('stop-the-flicker', 206, [
    ['A comparator compares an input voltage with a <b>threshold</b>. The output (green) is high when the input is above it.', p => ln(2.5, '2.5 V') + pic(clean, 2.5, 2.5, p), null, 2400],
    ['With noise on the input, the signal crosses the threshold many times, so the output <b>switches many times</b> for one real change.', p => ln(2.5, '2.5 V') + pic(sig, 2.5, 2.5, p), null, 2400],
    ['With hysteresis there are <b>two thresholds</b>. The output goes high above V<sub>high</sub> and low below V<sub>low</sub>. Between them it does not change.', p => r(16, Yv(2.8), 330, Yv(2.2) - Yv(2.8), Y, { o: .3, x: 0 }) + ln(2.8, '') + ln(2.2, '') + t(180, Yv(2.2) + 17, 'on above 2.8 V, off below 2.2 V', { z: 13 }) + pic(sig, 2.8, 2.2, p), null, 2800],
    [v => { const n = out(sig, 2.5 + v / 2, 2.5 - v / 2)[1]; return `The noise is 0.6 V from peak to peak. With a gap of ${v.toFixed(1)} V the output switches <b>${n} times</b>. ${n > 2 ? 'The gap is less than the noise.' : 'One change up and one down, as required.'} So make the gap as big as the noise.`; }, (p, v) => r(16, Yv(2.5 + v / 2), 330, Yv(2.5 - v / 2) - Yv(2.5 + v / 2), Y, { o: .3, x: 0 }) + ln(2.5 + v / 2, '') + ln(2.5 - v / 2, '') + t(180, Yv(2.5 - v / 2) + 17, `on above ${(2.5 + v / 2).toFixed(2)} V, off below ${(2.5 - v / 2).toFixed(2)} V`, { z: 13 }) + pic(sig, 2.5 + v / 2, 2.5 - v / 2, 1), [0, 1, .1, 0, 'V high minus V low, V']]
  ]);
}

// ---- pins: button, LED, motor
{
  const res = (x, y, o) => r(x - 9, y, 18, 38, 'var(--card)', { s: I, x: 2, o }), gnd = (x, y) => l([[x, y - 10], [x, y]], I, 3) + l([[x - 14, y], [x + 14, y]], I, 3) + l([[x - 8, y + 6], [x + 8, y + 6]], I, 3) + l([[x - 3, y + 12], [x + 3, y + 12]], I, 3);
  const flow = (pts, p, col = Y) => { const len = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1])), tot = len.reduce((a, b) => a + b); return Array.from({ length: Math.floor(tot / 26) }, (_, i) => { let d = (i * 26 + p * 78) % tot, j = 0; while (d > len[j]) d -= len[j++]; const u = d / len[j]; return c(mid(pts[j][0], pts[j + 1][0], u), mid(pts[j][1], pts[j + 1][1], u), 4, col, { s: K, w: 1 }); }).join(''); };
  const btn = (dn, pull = 1) => (pull ? t(120, 18, '5 V') + l([[120, 24], [120, 40]], I, 3) + res(120, 40) + l([[120, 78], [120, 104]], I, 3) : '') + l([[120, 104], [120, 128]], I, 3) + l([[120, 104], [230, 104]], I, 3) + (dn ? l([[120, 128], [120, 162]], I, 4) : l([[120, 128], [96, 158]], I, 4)) + c(120, 128, 4, I) + c(120, 164, 4, I) + gnd(120, 184) + t(80, 150, 'button', { a: 'end', z: 13, c: S });
  const pin = (s, col) => box(230, 82, 96, 44, s, col);
  see('light-switch', 210, [
    ['A button with a pull-up resistor. When it is open, the resistor <b>pulls the pin up</b> to 5 V, no current flows, and the pin reads <b>1</b>.', p => btn(0) + pin('pin = 1', B) + t(140, 64, 'pull-up', { a: 'start', z: 13, c: S })],
    ['When it is pressed, the pin is connected <b>directly to ground</b> and reads <b>0</b>. The resistor limits the current from the supply.', p => btn(1) + pin('pin = 0', R) + flow([[120, 24], [120, 176]], p), null, 2600],
    ['Without the pull-up, an open button leaves the pin connected to <b>nothing</b>. It floats, so the reading is not reliable.', p => btn(0, 0) + pin(['pin = ?', 'pin = 1', 'pin = 0', 'pin = ?'][Math.min(3, Math.floor(p * 4))], '#5b6875'), null, 2000],
    ['An LED on a 5 V pin. The LED drops 2 V, so the resistor must drop the <b>other 3 V</b>. For 10 mA, R = 3 &divide; 0.01 = 300 &Omega;.', p => box(14, 84, 70, 44, 'pin 5 V', B, { z: 14 }) + l([[84, 106], [110, 106]], I, 3) + r(110, 97, 60, 18, 'var(--card)', { s: I, x: 2 }) + l([[170, 106], [214, 106]], I, 3) + shape([[214, 90], [214, 122], [242, 106]], R) + l([[242, 90], [242, 122]], I, 3) + l([[242, 106], [300, 106], [300, 150]], I, 3) + gnd(300, 160) + r(110, 40, 114 * at(p, .2, .6), 26, Y) + r(226, 40, 76 * at(p, .6, 1), 26, R) + t(166, 58, '3 V', { c: K, o: at(p, .5, .6) }) + t(264, 58, '2 V', { c: W, o: at(p, .9, 1) }) + t(140, 136, 'resistor', { z: 13, c: S }) + t(228, 140, 'LED', { z: 13, c: S }), null, 1800],
    ['A motor needs far more current than a pin can supply. The pin drives the base of a <b>transistor</b>, which switches the motor current from the supply. When it switches off, the diode carries the current from the motor\'s inductance.', p => t(210, 16, '12 V') + l([[210, 22], [210, 180]], I, 3) + flow([[210, 22], [210, 176]], p, R) + c(210, 58, 18, 'var(--card)', { s: I, w: 3 }) + t(210, 64, 'M') + l([[210, 30], [270, 30], [270, 88], [210, 88]], I, 2.5) + shape([[258, 68], [282, 68], [270, 48]], I) + l([[258, 48], [282, 48]], I, 3) + box(166, 112, 88, 34, 'transistor', G, { z: 13 }) + gnd(210, 186) + box(10, 108, 56, 42, 'pin', B) + l([[66, 129], [84, 129]], I, 3) + r(84, 121, 44, 16, 'var(--card)', { s: I, x: 2 }) + l([[128, 129], [166, 129]], I, 3) + flow([[66, 129], [166, 129]], p) + t(96, 166, 'base current', { z: 13, c: S }) + t(228, 172, 'motor current', { a: 'start', z: 13, c: S }) + t(292, 64, 'diode', { a: 'start', z: 13, c: S }), null, 2600]
  ]);
}

// ---- interrupts
{
  const main = (a, b) => r(16 + 330 * a, 44, 330 * (b - a), 30, G), isr = (a, b, s) => r(16 + 330 * a, 112, 330 * (b - a), 30, R) + (b - a > .2 ? t(16 + 165 * (a + b), 132, s, { c: W, z: 12 }) : '');
  const lab = t(16, 36, 'main program', { a: 'start', z: 13, c: S }) + t(346, 104, 'interrupt routine', { a: 'end', z: 13, c: S }), X = u => 16 + 330 * u;
  const fl = (x, up) => up ? l([[x, 190], [x, 160]], I, 2) + shape([[x, 160], [x + 20, 167], [x, 174]], R) : '';
  see('break-in', 200, [
    ['The main program is running. An interrupt, such as a timer overflow or a received byte, can happen at <b>any</b> point in it.', p => lab + main(0, p), null, 1800],
    ['The hardware <b>sets the interrupt flag</b>. Main is suspended and the processor jumps to the interrupt service routine (ISR).', p => lab + main(0, Math.min(.35, .35 * p * 2)) + (p > .5 ? arrow(X(.35), 74, X(.35), 110, I, 3, at(p, .5, .7)) + isr(.35, .35 + .3 * at(p, .7, 1), 'ISR') + fl(X(.35), 1) + t(X(.35) + 28, 182, 'flag up', { a: 'start', z: 13 }) : ''), null, 2000],
    ['In the ISR: <b>test the flag, clear the flag, do the minimum work</b>, return. Main then resumes exactly where it stopped.', p => lab + main(0, .35) + arrow(X(.35), 74, X(.35), 110, I, 3) + isr(.35, .65, 'clear, count++') + arrow(X(.65), 110, X(.65), 76, I, 3, at(p, .1, .3)) + main(.65, .65 + .35 * at(p, .3, 1)) + fl(X(.35), p < .1) + t(X(.35), 182, p < .1 ? '' : 'flag down', { a: 'start', z: 13 }), null, 2000],
    ['If the ISR does not clear the flag, the interrupt is taken again as soon as it returns. <b>Main never runs again.</b>', p => lab + main(0, .3) + arrow(X(.3), 74, X(.3), 110, I, 3) + [0, 1, 2, 3].map(i => isr(.3 + i * .175, .3 + (i + at(p, i / 4, i / 4 + .2)) * .175 - .015, '')).join('') + fl(X(.3), 1) + t(X(.3) + 28, 182, 'flag still up', { a: 'start', z: 13 }), null, 2400],
    ['Main and the ISR share a variable. Without <b>volatile</b>, the compiler may keep a copy in a register, so main never sees the new value. Volatile forces a read from memory every time.', p => { const n = p > .5 ? 1 : 0; return box(130, 16, 100, 40, `count = ${n}`, Y, { z: 16 }) + box(236, 140, 100, 40, 'ISR', R) + arrow(286, 138, 206, 60, I, 3, at(p, .1, .5)) + box(24, 140, 110, 40, 'main', G) + arrow(154, 60, 92, 138, I, 3, at(p, .6, .9)) + t(70, 104, 'reads: ' + (p > .9 ? 1 : 0), { z: 14 }) + t(292, 104, 'adds 1', { z: 14 }); }, null, 2400]
  ]);
}

// ---- superloop
{
  const names = ['read|button', 'blink|LED', 'send|data'], pos = i => [[180, 38], [282, 150], [78, 150]][i], ang = u => -Math.PI / 2 + 2 * Math.PI * u;
  const ring = u => c(180, 112, 74, 'none', { s: N, w: 5 }) + c(180 + 74 * Math.cos(ang(u)), 112 + 74 * Math.sin(ang(u)), 8, R, { s: W }) + names.map((s, i) => { const [x, y] = pos(i), on = Math.abs(((u % 1) - i / 3 + 1.5) % 1 - .5) < .1; return box(x - 40, y - 21, 80, 42, s, on ? Y : 'var(--card)', { z: 13, s: G, c: on ? K : I }); }).join('');
  see('round-we-go', 214, [
    ['With no operating system, the program is one infinite loop, the <b>superloop</b>. It calls each task in turn.', p => ring(2 * p), null, 4200],
    ['If the blink task <b>waits</b> 500 ms, no other task runs in that time. A button press during the wait is missed.', p => ring(Math.min(p * 1.2, .333)) + t(180, 108, p > .35 ? 'blocked' : '', { z: 14 }) + t(180, 126, p > .35 ? `${Math.round(500 * at(p, .35, 1))} ms` : '', { z: 14 }), null, 3000],
    [v => `So do not wait. <b>Count loop iterations</b>. The loop period is 10 ms, so toggle the LED every 500 &divide; 10 = 50 ticks. Tick ${v}: the LED has toggled ${Math.floor(v / 50)} time${Math.floor(v / 50) === 1 ? '' : 's'}.`, (p, v) => ring(v / 6 % 1) + t(180, 108, 'count', { z: 13, c: S }) + t(180, 130, v % 50, { z: 22 }) + c(330, 40, 14, Math.floor(v / 50) % 2 ? Y : 'none', { s: I }) + t(330, 74, 'LED', { z: 13 }), [0, 160, 1, 0, 'Laps']],
    ['The count must <b>survive</b> between visits. A normal variable starts again at 0 each time. A <b>static</b> one keeps its value.', p => { const n = Math.floor(p * 4.99); return t(90, 30, 'normal') + t(270, 30, 'static') + box(50, 50, 80, 60, '1', '#5b6875', { z: 28 }) + box(230, 50, 80, 60, '' + (n + 1), G, { z: 28 }) + t(180, 144, `visit ${n + 1}`) + t(90, 176, 'never gets past 1', { z: 14, c: S }) + t(270, 176, 'counts up', { z: 14, c: S }); }, null, 3600],
    ['To count a button press once, compare the pin <b>now</b> with its value on the <b>last</b> pass. Count only when it was 1 and is now 0. Holding the button does not count again.', p => { const s = '1110000111', n = Math.min(9, Math.floor(p * 10)); return t(16, 30, 'pin value on each pass (pressed = 0)', { a: 'start', z: 14 }) + bits(20, 44, s, 32, i => i === n ? Y : i === n - 1 ? B : 0) + (n ? t(20 + n * 32 - 16, 98, 'last', { z: 12, a: 'end', c: S }) + t(20 + n * 32 + 4, 98, 'now', { z: 12, a: 'start' }) : '') + (n >= 3 ? arrow(132, 150, 132, 80, R, 3) + t(132, 170, 'one press, counted once') : ''); }, null, 4500]
  ]);
}

// ---- keypad
{
  const X = i => 120 + i * 70, Yy = i => 60 + i * 38, keys = ['123', '456', '789', '*0#'], pr = [2, 1];
  const grid = (col, closed) => [0, 1, 2].map(i => l([[X(i), 34], [X(i), 186]], col === i ? R : I, col === i ? 5 : 2) + t(X(i), 26, col === i ? '0' : col === -1 ? '' : '1', { m: 1, c: col === i ? 'var(--bad)' : I })).join('') + [0, 1, 2, 3].map(j => { const low = closed && col === 1 && j === 2; return l([[64, Yy(j)], [276, Yy(j)]], low ? R : I, low ? 5 : 2) + t(50, Yy(j) + 6, low ? '0' : '1', { m: 1, c: low ? 'var(--bad)' : I }); }).join('') + [0, 1, 2, 3].flatMap(j => [0, 1, 2].map(i => box(X(i) - 14, Yy(j) - 13, 28, 26, keys[j][i], closed && j === 2 && i === 1 ? Y : 'var(--card)', { s: I, z: 14, c: closed && j === 2 && i === 1 ? K : I }))).join('') + t(24, 26, 'rows', { z: 12, c: S }) + t(310, 26, 'columns', { z: 12, c: S });
  see('key-catcher', 214, [
    ['Twelve keys on only seven pins: four rows and three columns. Pressing a key <b>connects its row to its column</b>.', p => grid(-1, p > .5) + t(300, 140, p > .5 ? 'press 8' : '', { a: 'start', z: 14 })],
    ['The columns are outputs and the rows are inputs with pull-ups, so rows idle at 1. Drive <b>column 1 to 0</b>. No row changes, so the key is not in that column.', p => grid(p > .3 ? 0 : -1, 1)],
    ['Drive column 2 to 0. The pressed key connects it to row 3, so <b>row 3 reads 0</b>.', p => grid(p > .3 ? 1 : 0, 1)],
    ['Column 2 and row 3 identify key <b>8</b>. Drive one column, read all the rows, move to the next column.', p => grid(1, 1) + c(X(1), Yy(2), 22 + 3 * Math.sin(p * 9), 'none', { s: R, w: 4 })],
    [v => `Drive each column in turn with 8 held down. ${v === 1 ? '<b>Row 3 reads 0.</b>' : 'Every row reads 1.'} The scan is much faster than a key press, so none is missed.`, (p, v) => grid(v, 1), [0, 2, 1, 0, 'Column being driven']]
  ]);
}
}
