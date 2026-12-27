/* Dom Spokojny Brzeg: wyrazny nastepny krok pod kalendarzem wolnych terminow.
   Dolaczyc w index.html tuz przed </body>:  <script src="przycisk-rezerwacji.js"></script>
   Przycisk otwiera oferte na Airbnb z datami wybranymi w kalendarzu. */
(function () {
  var AIRBNB = 'https://www.airbnb.pl/rooms/994815088757480267';
  var kal = document.getElementById('kalendarz');
  var wyb = kal && kal.querySelector('.wyb');
  if (!wyb) return;

  var st = document.createElement('style');
  st.textContent =
    '#kalendarz .krok{margin-top:24px;padding:20px 24px;border-radius:10px;background:#fff;border:1px solid #cfe3df;display:flex;flex-wrap:wrap;gap:14px 24px;align-items:center;justify-content:space-between}' +
    '#kalendarz .krok[hidden]{display:none}' +
    '#kalendarz .krok p{margin:0;flex:1 1 260px}' +
    '#kalendarz .krok b{display:block}' +
    '#kalendarz .krok a.g{display:inline-block;background:#33736d;color:#fff;font-weight:700;text-decoration:none;padding:14px 26px;border-radius:6px;text-align:center}' +
    '#kalendarz .krok a.g:hover,#kalendarz .krok a.g:focus-visible{background:#275a55}' +
    '@media(max-width:560px){#kalendarz .krok a.g{width:100%;box-sizing:border-box}}';
  document.head.appendChild(st);

  var box = document.createElement('div');
  box.className = 'krok';
  box.hidden = true;
  var p = document.createElement('p'), b = document.createElement('b'), o = document.createElement('span');
  p.appendChild(b); p.appendChild(o);
  var a = document.createElement('a');
  a.className = 'g';
  box.appendChild(p); box.appendChild(a);
  wyb.parentNode.insertAdjacentElement('afterend', box);

  a.target = '_blank'; a.rel = 'noopener';
  a.textContent = 'Zarezerwuj na Airbnb';
  o.textContent = 'Wasze daty przejdą razem z Wami. Cenę i płatność zobaczycie na Airbnb.';

  function adres() {
    var d = document.querySelectorAll('#termin input[type=date]');
    var od = d[0] && d[0].value, dok = d[1] && d[1].value;
    return od && dok ? AIRBNB + '?check_in=' + od + '&check_out=' + dok : AIRBNB;
  }
  function odswiez() {
    var link = wyb.querySelector('a');
    box.hidden = !link;
    if (!link) return;
    var t = wyb.textContent.replace(link.textContent, '').trim().replace(/\.$/, '');
    if (b.textContent !== t) b.textContent = t;
    setTimeout(function () { a.href = adres(); }, 0);
  }
  a.addEventListener('click', function () { a.href = adres(); });
  new MutationObserver(odswiez).observe(wyb, { childList: true, subtree: true, characterData: true });
  odswiez();
})();
