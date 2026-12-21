/*! DeskMate 0.4.0-rc.1
MIT License

Copyright (c) 2026 PastelPaw

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
(function () {
  var CSS = [
    '.dm{color:#243544;line-height:1.7;word-break:keep-all;font-size:16px}',
    '.dm p{margin:0 0 6px}.dm h1{font-size:22px;font-weight:500;margin:0 0 10px;color:inherit}',
    '.dm h2{font-size:17px;font-weight:500;margin:16px 0 4px;color:#0f7c78}',
    '.dm table{border-collapse:collapse;width:100%;margin:8px 0;font-size:14px}',
    '.dm th,.dm td{text-align:left;border-bottom:1px solid #d9cf9a;padding:5px 6px}.dm th{font-weight:500}',
    '.dm code{font-family:var(--font-mono);font-size:13px;background:rgba(0,0,0,.05);padding:0 3px;border-radius:3px}',
    '.dm pre.code{font-family:var(--font-mono);font-size:13px;line-height:1.5;border-left:2px solid #c9b95c;padding:4px 10px;margin:8px 0;white-space:pre-wrap}',
    '.memo{background:#fff6c2;padding:18px 22px 22px;border-radius:2px 2px 18px 2px;position:relative;max-width:640px}',
    '.memo:after{content:"";position:absolute;bottom:0;right:0;width:20px;height:20px;background:#efe3a0;border-top-left-radius:7px}',
    '.notes{background:#fbf7ec repeating-linear-gradient(to bottom,transparent 0,transparent 31px,#d9e3ee 31px,#d9e3ee 32px);border:.5px solid #e6dcc4;border-radius:12px;padding:20px 28px 22px 56px;position:relative;line-height:32px;color:#1b2a4a}',
    '.notes:before{content:"";position:absolute;left:40px;top:0;bottom:0;width:1px;background:#efb3b3}',
    '.notes table{background:#fffdf6;line-height:22px}.notes th,.notes td{border:1px solid #cfd8e3}.notes th{background:#e3f2ef;color:#0b5c59}',
    '.report{border:.5px solid #cfd6de;border-radius:12px;padding:20px 24px;background:#fff}.report h2{color:#1f4e79;border-bottom:1px solid #e3e8ee}',
    '.dm{position:relative;overflow-wrap:anywhere;box-sizing:border-box;max-width:100%}.dm table{table-layout:fixed}.dm .bar{grid-template-columns:fit-content(35%) minmax(0,1fr) fit-content(30%)}.dm .kpi{min-width:0}.dm svg{max-width:100%}',
    '.dm.report .mk{background:#fff2a7}.dm.report [data-c=mint]{background:#bfeee0}.dm.report [data-c=blue]{background:#d1e5fa}.dm.report [data-c=pink]{background:#fbd6df}.dm.report [data-c=pen]{background:none;text-decoration:underline #d62f2f 2px;text-underline-offset:3px}',
    '.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:10px 0}',
    '.kpi{background:#f3f6f9;border-radius:8px;padding:10px 12px;line-height:1.4}.kpi b{display:block;font-size:22px;font-weight:500}.kpi span{font-size:13px;color:#5b6b78}',
    '.bar{display:grid;grid-template-columns:max-content 1fr max-content;gap:4px 10px;align-items:center;margin:8px 0;font-size:14px;line-height:1.4}',
    '.bar i{display:block;height:12px;border-radius:3px;background:#7fb8d8}',
    '.cap{font-size:13px;color:#5b6b78;margin-top:6px;line-height:1.4}',
    '.donut{display:flex;gap:18px;align-items:center;flex-wrap:wrap;margin:8px 0}.leg{font-size:14px;line-height:1.9}.leg i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:6px}.leg b{font-weight:500}',
    '.chk{margin:8px 0;font-size:14px;line-height:1.5}.chk div{display:flex;justify-content:space-between;border-bottom:1px solid #e3e8ee;padding:6px 2px}.chk em{font-style:normal;background:#eef3f7;border-radius:10px;padding:0 10px}',
    '@media (prefers-color-scheme:dark){.dm{filter:none}}'
  ].join('');
  var FILL = { '': '#ffe14d', mint: '#9fe6c8', blue: '#b5d4f4', pink: '#f7b8cf' };
  var PEN = '#d62f2f';

  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function hl(color, body) { return '<span class="mk" data-c="' + (color || '') + '">' + body + '</span>'; }
  function pen(body) { return '<span class="mk" data-c="pen">' + body + '</span>'; }
  var HL = 'M0 4 Q10 0 20 4 T60 4 T100 4 T140 4 T180 4 L200 4 L200 20 Q190 24 180 20 T140 20 T100 20 T60 20 T20 20 L0 20Z';
  var PN = 'M2 7 C40 3,80 10,120 6 S180 4,198 7';
  function paint(div) {
    var old = div.querySelectorAll('svg.ink');
    for (var i = 0; i < old.length; i++) old[i].remove();
    var box = div.getBoundingClientRect(), mks = div.querySelectorAll('.mk');
    for (var j = 0; j < mks.length; j++) {
      var c = mks[j].getAttribute('data-c'), rs = mks[j].getClientRects();
      for (var k = 0; k < rs.length; k++) {
        var r = rs[k], isPen = c === 'pen', h = isPen ? 10 : r.height - 4;
        var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'ink'); svg.setAttribute('aria-hidden', 'true');
        svg.setAttribute('viewBox', isPen ? '0 0 200 12' : '0 0 200 24'); svg.setAttribute('preserveAspectRatio', 'none');
        svg.style.cssText = 'position:absolute;pointer-events:none;user-select:none;mix-blend-mode:multiply;left:' + (r.left - box.left - 2) +
          'px;top:' + (isPen ? r.bottom - box.top - 6 : r.top - box.top + 2) + 'px;width:' + (r.width + 4) + 'px;height:' + h + 'px';
        svg.innerHTML = isPen ? '<path d="' + PN + '" fill="none" stroke="' + PEN + '" stroke-width="2.2" stroke-linecap="round"/>'
          : '<path d="' + HL + '" fill="' + FILL[c] + '" opacity=".75"/>';
        div.appendChild(svg);
      }
    }
  }
  function inline(s) {
    var codes = [];
    s = s.replace(/`([^`]+)`/g, function (_, c) { codes.push('<code>' + esc(c) + '</code>'); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = esc(s).replace(/\\\|/g, '|');
    s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/⟪([^⟪⟫]+)⟫/g, function (_, b) { return pen(b); });
    s = s.replace(/⟦(?:(mint|blue|pink):)?([^⟦⟧]+)⟧/g, function (_, c, b) { return hl(c, b); });
    return s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return codes[+i]; });
  }
  function cells(line) {
    return line.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(function (c) { return c.trim(); });
  }
  function num(v) { return /^\d+(?:\.\d+)?$/.test(v) ? Number(v) : NaN; }
  function table(rows, kind) {
    var head = cells(rows[0]), body = rows.slice(rows[1] && cells(rows[1]).every(c => /^:?-+:?$/.test(c)) ? 2 : 1).map(cells), h = [];
    if (!body.length || head.length !== 2 || body.some(r => r.length !== 2)) kind = null;
    if (kind === 'kpi') {
      return '<div class="kpis">' + body.map(function (r) { return '<div class="kpi"><span>' + inline(r[0]) + '</span><b>' + inline(r[1]) + '</b></div>'; }).join('') + '</div>';
    }
    var vals = body.map(function (r) { return num(r[1]); });
    if (!vals.every(Number.isFinite) || (kind === 'progress' && vals.some(v => v > 100)) ||
        (kind === 'line' && vals.length < 2) ||
        (kind === 'donut' && (vals.filter(v => v > 0).length < 2 || vals.length > 6)) ||
        (kind === 'bar' && !vals.some(Boolean))) {
      if (kind !== 'check') kind = null;
    }
    var cap = head.length === 2 ? '<div class="cap">' + inline(head[0]) + ' · ' + inline(head[1]) + '</div>' : '';
    var label = ' role="img" aria-label="' + esc(head.join(' / ') + ': ' + body.map(function (r) { return r[0] + ' ' + r[1]; }).join(', ')) + '"';
    if (kind === 'line') {
      var W = 600, H = 180, P = 28, mx = Math.max.apply(null, vals), mn = Math.min(0, Math.min.apply(null, vals));
      var pts = vals.map(function (v, j) { return [P + j * (W - 2 * P) / Math.max(1, vals.length - 1), H - P - (v - mn) / ((mx - mn) || 1) * (H - 2 * P)]; });
      var svgL = '<svg viewBox="0 0 ' + W + ' ' + H + '" style="width:100%;height:auto"' + label + '>' +
        '<line x1="' + P + '" x2="' + (W - P) + '" y1="' + (H - P) + '" y2="' + (H - P) + '" stroke="#cfd8e3"/>' +
        '<polyline fill="none" stroke="#3f8fc0" stroke-width="2.5" points="' + pts.map(function (p) { return p.join(','); }).join(' ') + '"/>' +
        pts.map(function (p, j) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#3f8fc0"/><text x="' + p[0] + '" y="' + (p[1] - 9) + '" font-size="12" text-anchor="middle" fill="#243544">' + esc(body[j][1]) + '</text><text x="' + p[0] + '" y="' + (H - 8) + '" font-size="12" text-anchor="middle" fill="#5b6b78">' + esc(body[j][0]) + '</text>'; }).join('') + '</svg>';
      return svgL + cap;
    }
    if (kind === 'donut') {
      var tot = vals.reduce(function (a, b) { return a + b; }, 0), acc = 0, C = ['#7fb8d8', '#f2c14e', '#9fd3b5', '#e8a0b4', '#b6a6e0', '#c9cfd6'];
      var arcs = vals.map(function (v, j) {
        var a0 = acc / tot * 2 * Math.PI; acc += v; var a1 = acc / tot * 2 * Math.PI, R = 60, r = 36;
        var p = function (a, rr) { return (80 + rr * Math.sin(a)).toFixed(1) + ' ' + (80 - rr * Math.cos(a)).toFixed(1); };
        var big = a1 - a0 > Math.PI ? 1 : 0;
        return '<path d="M' + p(a0, R) + ' A' + R + ' ' + R + ' 0 ' + big + ' 1 ' + p(a1, R) + ' L' + p(a1, r) + ' A' + r + ' ' + r + ' 0 ' + big + ' 0 ' + p(a0, r) + 'Z" fill="' + C[j % 6] + '"/>';
      }).join('');
      var leg = body.map(function (r, j) { return '<div><i style="background:' + C[j % 6] + '"></i>' + inline(r[0]) + ' <b>' + inline(r[1]) + '</b> (' + (100 * vals[j] / tot).toFixed(1) + '%)</div>'; }).join('');
      return '<div class="donut"><svg viewBox="0 0 160 160" width="150"' + label + '>' + arcs + '</svg><div class="leg">' + leg + '</div></div>' + cap;
    }
    if (kind === 'check') {
      return '<div class="chk">' + body.map(function (r) { return '<div><span>' + inline(r[0]) + '</span><em>' + inline(r[1]) + '</em></div>'; }).join('') + '</div>';
    }
    if (kind === 'bar' || kind === 'progress') {
      var max = kind === 'progress' ? 100 : Math.max.apply(null, body.map(function (r) { return num(r[1]); }));
      h.push('<div class="bar"' + label + '>');
      body.forEach(function (r) { h.push('<span>' + inline(r[0]) + '</span><i style="width:' + (100 * num(r[1]) / max).toFixed(1) + '%"></i><span>' + inline(r[1]) + '</span>'); });
      h.push('</div><div class="cap">' + inline(head[0]) + ' · ' + inline(head[1]) + '</div>');
      return h.join('');
    }
    h.push('<table><thead><tr>' + head.map(function (c) { return '<th>' + inline(c) + '</th>'; }).join('') + '</tr></thead><tbody>');
    body.forEach(function (r) { h.push('<tr>' + r.map(function (c) { return '<td>' + inline(c) + '</td>'; }).join('') + '</tr>'); });
    return h.join('') + '</tbody></table>';
  }
  function render(md, kind) {
    var lines = md.replace(/\r/g, '').split('\n'), out = [], i = 0, n2 = 0, chart = null;
    while (i < lines.length) {
      var l = lines[i];
      var m = l.trim().match(/^<!--dm:(\w+)-->$/);
      if (m) { chart = m[1]; i++; continue; }
      if (chart && !l.trim()) { i++; continue; }
      if (!/^\s*\|/.test(l)) chart = null;
      if (/^```/.test(l)) {
        var buf = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        i++; out.push('<pre class="code">' + esc(buf.join('\n')) + '</pre>'); continue;
      }
      if (/^\s*\|/.test(l)) {
        var rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(lines[i++]);
        /* 빈 줄 없이 이어 붙은 표 방어: 중간에 구분선(|---|)이 다시 나오면 그 앞 줄부터 새 표로 나눈다 */
        var SEP = /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)*\|?\s*$/, start = 0;
        for (var j = 2; j < rows.length; j++) {
          if (SEP.test(rows[j]) && j - 1 > start) { out.push(table(rows.slice(start, j - 1), chart)); chart = null; start = j - 1; }
        }
        out.push(table(rows.slice(start), chart)); chart = null; continue;
      }
      chart = null;
      if (/^# /.test(l)) out.push('<h1>' + inline(l.slice(2)) + '</h1>');
      else if (/^## /.test(l)) out.push('<h2>' + (kind === 'memo' ? '' : String(++n2).padStart(2, '0') + ' ') + inline(l.slice(3)) + '</h2>');
      else if (l.trim()) out.push('<p>' + inline(l.trim()) + '</p>');
      i++;
    }
    return out.join('');
  }
  function run() {
    if (!document.getElementById('dm-css')) {
      var st = document.createElement('style'); st.id = 'dm-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    var srcs = document.querySelectorAll('pre.dm-src,xmp.dm,script[type="text/x-deskmate"]');
    for (var k = 0; k < srcs.length; k++) {
      var el = srcs[k], kind = el.getAttribute('data-kind') || 'memo';
      if (el.dataset.done || !['memo','notes','report'].includes(el.dataset.kind) ||
          (el.hasAttribute('data-v') && el.dataset.v !== '1')) continue;
      var div = document.createElement('div');
      div.className = 'dm ' + kind;
      try {
        div.innerHTML = render(el.textContent.replace(/^\n/, ''), kind);
        el.after(div);
        if (kind !== 'report') {
          paint(div);
          if (window.ResizeObserver) new ResizeObserver(paint.bind(null, div)).observe(div);
        }
        if (el.tagName === 'SCRIPT') el.dataset.done = 1;
        else el.remove();
      } catch (err) {
        div.remove();
        console.error('DeskMate: original text retained', err);
      }
    }
  }
  window.DeskMate = { version: '0.4.0-rc.1', render: render, run: run };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
