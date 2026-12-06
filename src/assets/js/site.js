/* how to ai: kleine Interaktionen ohne Framework */
(function () {
  'use strict';
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  // Startseite: Schalter «Suchst du Unterstützung?»
  $$('[data-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.parentElement;
      $$('[data-mode]', group).forEach(function (b) {
        var on = b === btn;
        b.setAttribute('style', on ? group.dataset.on : group.dataset.off);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      $$('[data-mode-panel]').forEach(function (p) { p.hidden = p.dataset.modePanel !== btn.dataset.mode; });
    });
  });

  // Startseite: Projekte durchklicken
  var refButtons = $$('[data-ref]');
  function showRef(i) {
    var n = refButtons.length; if (!n) return;
    i = (i + n) % n;
    var list = refButtons[0].parentElement;
    refButtons.forEach(function (b, k) {
      b.setAttribute('style', k === i ? list.dataset.on : list.dataset.off);
      b.setAttribute('aria-pressed', k === i ? 'true' : 'false');
    });
    $$('[data-ref-panel]').forEach(function (p) { p.hidden = Number(p.dataset.refPanel) !== i; });
    showRef.current = i;
  }
  showRef.current = 0;
  refButtons.forEach(function (b, k) { b.addEventListener('click', function () { showRef(k); }); });
  $$('[data-ref-step]').forEach(function (b) {
    b.addEventListener('click', function () { showRef(showRef.current + Number(b.dataset.refStep)); });
  });

  // Startseite: Kontaktformular öffnet das eigene Mailprogramm
  var send = document.querySelector('[data-contact="send"]');
  if (send) {
    send.addEventListener('click', function () {
      var val = function (id) { var e = document.getElementById(id); return e ? e.value.trim() : ''; };
      var body = val('idee') + '\n\n' + val('name') + '\n' + val('mail');
      window.location.href = 'mailto:' + (send.dataset.mail || 'dominik@how-to-ai.ch') + '?subject=' + encodeURIComponent('Kaffee und KI') + '&body=' + encodeURIComponent(body);
    });
  }

  // KI-Basics, Skizze 1: nächstes Wort würfeln
  var roll = document.querySelector('[data-s1="roll"]');
  if (roll) {
    var greedyBtn = document.querySelector('[data-s1="greedy"]');
    var drawn = document.querySelector('[data-s1="drawn"]');
    var cont = document.querySelector('[data-s1="cont"]');
    var words = $$('[data-s1="word"]').map(function (li) {
      var bar = li.querySelector('.balken'), label = bar.nextElementSibling, contEl = li.children[2];
      return { name: li.children[0].textContent.trim(), p: parseInt(label.textContent, 10) || 0,
        cont: contEl.textContent.replace(/^\s*↳\s*…\s*/, '').trim(), bar: bar, label: label, contEl: contEl, count: 0 };
    });
    var greedy = false;
    roll.addEventListener('click', function () {
      var idx = 0;
      if (!greedy) {
        var total = words.reduce(function (a, w) { return a + w.p; }, 0), r = Math.random() * total;
        for (var i = 0; i < words.length; i++) { r -= words[i].p; if (r < 0) { idx = i; break; } }
      } else {
        words.forEach(function (w, i) { if (w.p > words[idx].p) idx = i; });
      }
      words[idx].count += 1;
      words.forEach(function (w, i) {
        var on = i === idx;
        w.bar.style.background = on ? '#a35f07' : '#dce9ff';
        w.label.textContent = w.p + ' %' + (w.count ? ' · ' + w.count + '× gezogen' : '');
        w.contEl.style.color = on ? '#2d5fd4' : '#8e9bb8';
        w.contEl.style.fontWeight = on ? '700' : '500';
      });
      drawn.textContent = words[idx].name;
      cont.textContent = words[idx].cont;
      roll.textContent = 'Nochmal würfeln';
    });
    if (greedyBtn) {
      greedyBtn.addEventListener('click', function () {
        greedy = !greedy;
        greedyBtn.setAttribute('aria-pressed', greedy ? 'true' : 'false');
        greedyBtn.style.background = greedy ? '#0e0e0e' : '#ffffff';
        greedyBtn.style.color = greedy ? '#f4f8ff' : '#0e0e0e';
        greedyBtn.style.borderColor = greedy ? '#0e0e0e' : '#8e9bb8';
      });
    }
  }

  // KI-Basics, Skizze 3: Buzzwords im Chat umschalten
  document.addEventListener('click', function (ev) {
    var btn = ev.target.closest ? ev.target.closest('[data-demo]') : null;
    if (!btn) return;
    $$('[data-demo-panel]').forEach(function (p) { p.hidden = p.dataset.demoPanel !== btn.dataset.demo; });
    $$('.demo-chips [data-demo]').forEach(function (c) { c.setAttribute('aria-pressed', c.dataset.demo === btn.dataset.demo ? 'true' : 'false'); });
  });

  // KI-Basics, Skizze 2 auf dem Handy: Etappe für Etappe
  var d2 = document.querySelector('[data-d2]');
  if (d2) {
    var fall = 'lab', schritt = 1;
    var zeige = function () {
      $$('[data-d2-panel]', d2).forEach(function (p) { p.hidden = p.dataset.d2Panel !== fall + '-' + schritt; });
      $$('[data-d2-kopf]', d2).forEach(function (p) { p.hidden = p.dataset.d2Kopf !== fall; });
      $$('[data-d2-fall]', d2).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.d2Fall === fall ? 'true' : 'false'); });
      $$('[data-d2-schritt]', d2).forEach(function (b) { b.disabled = schritt + Number(b.dataset.d2Schritt) < 1 || schritt + Number(b.dataset.d2Schritt) > 4; });
    };
    $$('[data-d2-fall]', d2).forEach(function (b) { b.addEventListener('click', function () { fall = b.dataset.d2Fall; zeige(); }); });
    $$('[data-d2-schritt]', d2).forEach(function (b) { b.addEventListener('click', function () { schritt += Number(b.dataset.d2Schritt); zeige(); }); });
  }
})();
