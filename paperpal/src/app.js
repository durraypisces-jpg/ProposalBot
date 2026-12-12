
// ---------- The app screen (plain JavaScript, works offline) ----------
var state = { subject: 'Science', topic: 'Cells', grade: '7', level: 2, mcq: 4, fib: 3, short: 2, showKey: true, seed: 1207 };
var LEVEL_NAMES = ['Easy', 'Medium', 'Hard'];

function topicsFor(subject, grade) {
  var all = BANK[subject];
  return Object.keys(all).filter(function (k) { return grade >= all[k].g[0] && grade <= all[k].g[1]; });
}
function maxFor(type, topic) {
  var t = BANK[state.subject][topic];
  return t.gen ? 10 : t[type].length;
}
function current() {
  var g = parseInt(state.grade, 10), topics = topicsFor(state.subject, g);
  var topic = topics.indexOf(state.topic) >= 0 ? state.topic : topics[0];
  var counts = { mcq: Math.min(state.mcq, maxFor('mcq', topic)), fib: Math.min(state.fib, maxFor('fib', topic)), short: Math.min(state.short, maxFor('short', topic)) };
  var ws = buildWorksheet(state.subject, topic, state.level, counts, state.seed, g);
  var total = ws.mcq.length + ws.fib.length + ws.short.length * 3;
  return { grade: g, topics: topics, topic: topic, counts: counts, ws: ws, total: total, accent: SUBJECT_COLORS[state.subject] };
}

function pillStyle(on, col) {
  return on ? 'background:' + col + ';color:#fff;border-color:' + col : 'background:#fff;color:#16203A;border-color:#D5D9E6';
}

function render() {
  var c = current(), a = c.accent, h = [];
  document.documentElement.style.setProperty('--accent', a);
  document.documentElement.style.setProperty('--tint', a + '1A');

  h.push('<header class="head"><div class="bubble" style="width:220px;height:220px;background:rgba(255,255,255,.10);right:-40px;top:-90px"></div><div class="bubble" style="width:120px;height:120px;background:#FFC93C;opacity:.9;right:200px;bottom:-80px"></div>');
  h.push('<div class="head-in"><div class="logo"><div class="logo-box"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#16203A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6"/><path d="M9 17h4"/></svg></div>');
  h.push('<div><div class="brand">PaperPal</div><div style="font-size:14px;font-weight:600">The AI Worksheet Maker</div></div></div>');
  h.push('<div class="chips"><span class="chip">Grades 1–8</span><span class="chip">7 subjects</span><span class="chip">Ready to print</span></div></div></header>');

  h.push('<div class="wrap"><section class="panel" aria-label="Worksheet settings">');
  h.push('<div><h2>Let\'s make a worksheet!</h2><p class="muted">Choose a grade, subject, topic and level. PaperPal builds the questions for you.</p></div>');

  h.push('<div class="step"><div class="step-t"><span class="num">1</span>Grade</div><div class="grid4">');
  for (var g = 1; g <= 8; g++) {
    var on = state.grade === String(g);
    h.push('<button class="pill" data-act="grade" data-v="' + g + '" aria-pressed="' + on + '" aria-label="Grade ' + g + '" style="' + pillStyle(on, a) + ';font-size:16px;font-weight:800">' + g + '</button>');
  }
  h.push('</div></div>');

  h.push('<div class="step"><div class="step-t"><span class="num">2</span>Subject</div><div class="grid2">');
  Object.keys(BANK).forEach(function (s) {
    var on = state.subject === s, col = SUBJECT_COLORS[s];
    var st = on ? 'background:' + col + ';color:#fff;border-color:' + col : 'background:' + col + '14;color:' + col + ';border-color:' + col + '40';
    h.push('<button class="subj" data-act="subject" data-v="' + esc(s) + '" aria-pressed="' + on + '" style="' + st + '"><span class="dot" style="background:' + (on ? '#FFC93C' : col) + '"></span>' + esc(s) + '</button>');
  });
  h.push('</div></div>');

  h.push('<label class="step"><span class="step-t"><span class="num">3</span>Topic</span><select id="topic">');
  c.topics.forEach(function (t) { h.push('<option value="' + esc(t) + '"' + (t === c.topic ? ' selected' : '') + '>' + esc(t) + '</option>'); });
  h.push('</select></label>');

  h.push('<div class="step"><div class="step-t"><span class="num">4</span>Difficulty</div><div class="grid3">');
  LEVEL_NAMES.forEach(function (n, i) {
    var on = state.level === i + 1, col = LEVEL_COLORS[i];
    var st = on ? 'background:' + col + ';color:#fff;border-color:' + col : 'background:' + col + '14;color:' + col + ';border-color:' + col + '55';
    h.push('<button class="pill" data-act="level" data-v="' + (i + 1) + '" aria-pressed="' + on + '" style="' + st + '">' + n + '</button>');
  });
  h.push('</div></div>');

  h.push('<div class="step" style="gap:8px"><div class="step-t"><span class="num">5</span>How many questions?</div>');
  [['mcq', 'Multiple choice'], ['fib', 'Fill in the blanks'], ['short', 'Short answers']].forEach(function (d) {
    h.push('<div class="counter"><div style="font-size:14px;font-weight:600">' + d[1] + ' <span style="color:#535C70;font-size:12px;font-weight:500">(max ' + maxFor(d[0], c.topic) + ')</span></div>');
    h.push('<div style="display:flex;align-items:center;gap:6px"><button class="sq" data-act="dec" data-v="' + d[0] + '" aria-label="Fewer ' + d[1].toLowerCase() + '" style="background:#fff;color:' + a + '">−</button>');
    h.push('<b>' + c.counts[d[0]] + '</b><button class="sq" data-act="inc" data-v="' + d[0] + '" aria-label="More ' + d[1].toLowerCase() + '" style="background:' + a + ';color:#fff">+</button></div></div>');
  });
  h.push('</div>');

  h.push('<div class="step"><div class="step-t"><span class="num">6</span>Do you want an answer sheet?</div><div class="grid2">');
  h.push('<button class="pill" data-act="key" data-v="1" aria-pressed="' + state.showKey + '" style="' + pillStyle(state.showKey, a) + '">Yes, include it</button>');
  h.push('<button class="pill" data-act="key" data-v="0" aria-pressed="' + !state.showKey + '" style="' + pillStyle(!state.showKey, a) + '">No, skip it</button></div>');
  h.push('<div class="note">' + (state.showKey ? 'The answer sheet goes on its own page, so you can keep it for the teacher.' : 'The worksheet will have no answers.') + '</div></div>');

  h.push('<div class="step" style="gap:12px">');
  h.push('<button class="big" data-act="new" style="background:#FFC93C;color:#16203A;font-weight:800;box-shadow:0 4px 0 #D9A400"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>Generate new worksheet</button>');
  h.push('<button class="big" data-act="word" style="background:#2B579A;color:#fff;box-shadow:0 4px 0 #1B3B6F"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M8 12l1.5 5 1.5-4 1.5 4 1.5-5"/></svg>Download Word file</button>');
  h.push('<div style="border:2px solid #B91C1C33;background:#B91C1C0D;border-radius:14px;padding:12px;display:flex;flex-direction:column;gap:8px">');
  h.push('<div style="display:flex;align-items:center;gap:8px;font-weight:800;color:#B91C1C;font-size:15px"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11v6"/><path d="M9.5 14.5L12 17l2.5-2.5"/></svg>Download PDF</div>');
  h.push('<button class="big" data-act="pdf" data-v="both" style="height:46px;font-size:15px;background:#B91C1C;color:#fff;box-shadow:0 3px 0 #7F1414">Worksheet + answers</button>');
  h.push('<div class="grid2"><button class="big" data-act="pdf" data-v="sheet" style="height:46px;font-size:13px;background:#fff;color:#B91C1C;border:2px solid #B91C1C">Worksheet only</button>');
  h.push('<button class="big" data-act="pdf" data-v="key" style="height:46px;font-size:13px;background:#fff;color:#B91C1C;border:2px solid #B91C1C">Answers only</button></div></div>');
  h.push('<button class="big" data-act="print" style="background:' + a + ';color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.25)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9V3h12v6"/><rect x="6" y="14" width="12" height="7"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/></svg>Print worksheet</button>');
  h.push('</div><p class="muted" style="font-size:12px">Worksheet #' + state.seed + ' · Every click makes a fresh mix: questions are picked and shuffled, and Maths questions get new numbers.</p></section>');

  // ----- the worksheet -----
  var ws = c.ws;
  h.push('<main class="sheet"><div class="bar"></div><div class="pad">');
  h.push('<div class="ws-top"><div><span class="tag">' + esc(state.subject) + ' · Grade ' + state.grade + ' · ' + LEVEL_NAMES[state.level - 1] + '</span><h1>' + esc(c.topic) + ' – Practice Worksheet</h1></div>');
  h.push('<div style="font-size:13px;color:#535C70">Total marks: <strong style="color:#16203A;font-size:18px">' + c.total + '</strong></div></div>');
  h.push('<div class="lines"><div>Name:</div><div>Date:</div><div>Score: ______ / ' + c.total + '</div></div>');
  if (ws.mcq.length) {
    h.push('<section class="sec"><h2><span class="badge">A</span>Multiple choice</h2><p>Circle the correct answer. (1 mark each)</p><ol>');
    ws.mcq.forEach(function (q) {
      h.push('<li><div style="font-weight:500">' + esc(q.q) + '</div><div class="opts">' + q.opts.map(function (o) { return '<div>(' + o.letter + ') ' + esc(o.text) + '</div>'; }).join('') + '</div></li>');
    });
    h.push('</ol></section>');
  }
  if (ws.fib.length) {
    h.push('<section class="sec"><h2><span class="badge">B</span>Fill in the blanks</h2><p>Write the missing word or number. (1 mark each)</p><ol>');
    ws.fib.forEach(function (q) { h.push('<li>' + esc(q.q) + '</li>'); });
    h.push('</ol></section>');
  }
  if (ws.short.length) {
    h.push('<section class="sec"><h2><span class="badge">C</span>Short answers</h2><p>Answer in 2–3 sentences or show your working. (3 marks each)</p><ol>');
    ws.short.forEach(function (q) { h.push('<li><div style="font-weight:500">' + esc(q.q) + '</div><div class="rule"></div><div class="rule"></div><div class="rule"></div></li>'); });
    h.push('</ol></section>');
  }
  if (!c.total) h.push('<p style="padding:24px;border:1px dashed #AEB7C9;border-radius:8px;color:#535C70;text-align:center">Add at least one question with the + buttons to build a worksheet.</p>');
  if (state.showKey && c.total) {
    h.push('<section class="key"><h2>Answer sheet</h2>');
    if (ws.mcq.length) h.push('<b>Section A</b><div class="row">' + ws.mcq.map(function (q) { return '<div>' + q.n + '. (' + q.keyLetter + ') ' + esc(q.answer) + '</div>'; }).join('') + '</div>');
    if (ws.fib.length) h.push('<b>Section B</b><div class="row">' + ws.fib.map(function (q) { return '<div>' + q.n + '. ' + esc(q.answer) + '</div>'; }).join('') + '</div>');
    if (ws.short.length) h.push('<b>Section C</b><div class="row" style="flex-direction:column">' + ws.short.map(function (q) { return '<div>' + q.n + '. ' + esc(q.answer) + '</div>'; }).join('') + '</div>');
    h.push('</section>');
  }
  h.push('<div class="foot">Made with PaperPal – The AI Worksheet Maker</div></div></main></div>');

  document.getElementById('app').innerHTML = h.join('');
  document.getElementById('topic').addEventListener('change', function (e) { state.topic = e.target.value; render(); });
}

function fileStem(c) {
  return ('PaperPal ' + state.subject + ' ' + c.topic + ' Grade ' + state.grade).replace(/[^A-Za-z0-9 ()-]+/g, '').replace(/\s+/g, ' ').trim();
}
function sheetMeta(c) {
  return { tag: state.subject + ' · Grade ' + state.grade + ' · ' + LEVEL_NAMES[state.level - 1], title: c.topic + ' – Practice Worksheet', total: c.total };
}

// ---------- PDF download (uses the built-in jsPDF library) ----------
// The standard PDF fonts only know basic Latin letters, so swap the few special symbols we use.
function pdfText(s) {
  return String(s).replace(/[–—]/g, '-').replace(/−/g, '-').replace(/→/g, '->').replace(/√/g, 'sqrt ')
    .replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/…/g, '...').replace(/[^\x00-\xFF]/g, '?');
}
function hexRgb(hex) { var n = parseInt(hex.slice(1, 7), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
// mode: 'both' = worksheet + answer sheet, 'sheet' = worksheet only, 'key' = answer sheet only
function buildPdf(ws, meta, mode, color) {
  var doc = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4' });
  var W = 210, M = 18, BOTTOM = 280, y = 22, accent = hexRgb(color), INK = [22, 32, 58], MUTED = [83, 92, 112];
  function need(h) { if (y + h > BOTTOM) { doc.addPage(); y = 22; } }
  function write(str, x, size, style, col, width) {
    doc.setFont('helvetica', style || 'normal');
    doc.setFontSize(size);
    doc.setTextColor(col[0], col[1], col[2]);
    var lines = doc.splitTextToSize(pdfText(str), width || (W - M - x)), lh = size * 0.45;
    need(lines.length * lh);
    doc.text(lines, x, y);
    y += lines.length * lh;
  }
  function section(letter, title, note) {
    need(18);
    y += 4;
    doc.setFillColor(accent[0], accent[1], accent[2]);
    doc.roundedRect(M, y - 5.2, 7.5, 7.5, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(255, 255, 255);
    doc.text(letter, M + 3.75, y, { align: 'center' });
    doc.setFontSize(14); doc.setTextColor(INK[0], INK[1], INK[2]);
    doc.text(pdfText(title), M + 11, y);
    y += 6;
    write(note, M, 9, 'normal', MUTED);
    y += 3;
  }

  if (mode !== 'key') {
  // Heading
  write(meta.tag.toUpperCase(), M, 9, 'bold', accent);
  y += 5;
  write(meta.title, M, 20, 'bold', INK);
  doc.setDrawColor(accent[0], accent[1], accent[2]); doc.setLineWidth(1);
  doc.line(M, y - 2, W - M, y - 2);
  y += 7;
  write('Name: ______________________     Date: ______________     Score: ______ / ' + meta.total, M, 11, 'normal', INK);
  y += 2;

  if (ws.mcq.length) {
    section('A', 'Multiple choice', 'Circle the correct answer. (1 mark each)');
    ws.mcq.forEach(function (q) {
      need(20);
      write(q.n + '.  ' + q.q, M, 11, 'bold', INK);
      y += 1.5;
      for (var i = 0; i < q.opts.length; i += 2) {
        doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5); doc.setTextColor(INK[0], INK[1], INK[2]);
        var colW = (W - 2 * M - 12) / 2;
        var left = doc.splitTextToSize(pdfText('(' + q.opts[i].letter + ') ' + q.opts[i].text), colW);
        var right = q.opts[i + 1] ? doc.splitTextToSize(pdfText('(' + q.opts[i + 1].letter + ') ' + q.opts[i + 1].text), colW) : [];
        var h = Math.max(left.length, right.length) * 4.7;
        need(h);
        doc.text(left, M + 6, y);
        if (right.length) doc.text(right, M + 6 + colW + 6, y);
        y += h;
      }
      y += 3;
    });
  }
  if (ws.fib.length) {
    section('B', 'Fill in the blanks', 'Write the missing word or number. (1 mark each)');
    ws.fib.forEach(function (q) { write(q.n + '.  ' + q.q, M, 11, 'normal', INK); y += 4; });
  }
  if (ws.short.length) {
    section('C', 'Short answers', 'Answer in 2-3 sentences or show your working. (3 marks each)');
    ws.short.forEach(function (q) {
      need(34);
      write(q.n + '.  ' + q.q, M, 11, 'bold', INK);
      doc.setDrawColor(174, 183, 201); doc.setLineWidth(0.3);
      for (var i = 0; i < 3; i++) { y += 8; doc.line(M + 6, y, W - M, y); }
      y += 7;
    });
  }
  }
  if (mode !== 'sheet' && meta.total) {
    if (mode === 'both') { doc.addPage(); y = 22; }
    write('Answer sheet', M, 20, 'bold', accent);
    write(meta.tag + ' · ' + meta.title, M, 10, 'normal', MUTED);
    y += 4;
    if (ws.mcq.length) { write('Section A', M, 12, 'bold', INK); ws.mcq.forEach(function (q) { write(q.n + '.  (' + q.keyLetter + ') ' + q.answer, M + 4, 11, 'normal', INK); }); y += 4; }
    if (ws.fib.length) { write('Section B', M, 12, 'bold', INK); ws.fib.forEach(function (q) { write(q.n + '.  ' + q.answer, M + 4, 11, 'normal', INK); }); y += 4; }
    if (ws.short.length) { write('Section C', M, 12, 'bold', INK); ws.short.forEach(function (q) { write(q.n + '.  ' + q.answer, M + 4, 11, 'normal', INK); y += 1.5; }); }
  }

  // Footer on every page
  var pages = doc.getNumberOfPages();
  for (var p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(MUTED[0], MUTED[1], MUTED[2]);
    doc.text('Made with PaperPal - The AI Worksheet Maker', M, 290);
    doc.text('Page ' + p + ' of ' + pages, W - M, 290, { align: 'right' });
  }
  return doc;
}
function downloadPdf(mode) {
  var c = current();
  if (!c.total) { alert('Add at least one question first.'); return; }
  if (!window.jspdf) { alert('Sorry, the PDF tool did not load. Please use Print worksheet and choose "Save as PDF".'); return; }
  var suffix = mode === 'key' ? ' - Answers' : mode === 'sheet' ? ' - Worksheet' : '';
  buildPdf(c.ws, sheetMeta(c), mode, c.accent).save(fileStem(c) + suffix + '.pdf');
}

function downloadWord() {
  var c = current();
  var meta = sheetMeta(c);
  var blob = new Blob(['﻿', buildDoc(c.ws, meta, state.showKey, c.accent)], { type: 'application/msword' });
  var name = fileStem(c) + '.doc';
  var link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(function () { URL.revokeObjectURL(link.href); }, 60000);
}

document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-act]');
  if (!b) return;
  var act = b.getAttribute('data-act'), v = b.getAttribute('data-v');
  if (act === 'grade') {
    var list = topicsFor(state.subject, parseInt(v, 10));
    state.grade = v;
    if (list.indexOf(state.topic) < 0) state.topic = list[0];
  }
  if (act === 'subject') { state.subject = v; state.topic = topicsFor(v, parseInt(state.grade, 10))[0]; }
  if (act === 'level') state.level = parseInt(v, 10);
  if (act === 'dec') state[v] = Math.max(0, Math.min(state[v], maxFor(v, current().topic)) - 1);
  if (act === 'inc') state[v] = Math.min(maxFor(v, current().topic), state[v] + 1);
  if (act === 'key') state.showKey = v === '1';
  if (act === 'new') state.seed = 1000 + Math.floor(Math.random() * 9000);
  if (act === 'print') { window.print(); return; }
  if (act === 'word') { downloadWord(); return; }
  if (act === 'pdf') { downloadPdf(v); return; }
  render();
});

render();
</script>
</body>
</html>
