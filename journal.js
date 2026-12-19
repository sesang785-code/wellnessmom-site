/* Wellness Mom Journal — 카드 정렬·카테고리 필터 */
(function () {
  'use strict';

  // ── 표시 설정 ──────────────────────────────────────────────
  // 'journey' : 처음 온 방문자를 위한 신뢰 여정 순서 (기본, HTML에 적힌 순서 그대로)
  // 'latest'  : 최신순 (14 → 1)
  // 'written' : 작성순 (1 → 14)
  // 미리보기 주소 끝에 ?order=latest 또는 ?order=written 을 붙이면
  // 파일을 고치지 않고 바로 그 순서로 볼 수 있습니다.
  var JOURNAL_ORDER = 'journey';

  var grid = document.getElementById('journalGrid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.journal-card'));
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
  var empty = document.getElementById('journalEmpty');

  function num(card, attr) {
    return parseInt(card.getAttribute(attr), 10) || 0;
  }

  // 정렬
  var order = JOURNAL_ORDER;
  try {
    var q = new URLSearchParams(window.location.search).get('order');
    if (q === 'journey' || q === 'latest' || q === 'written') order = q;
  } catch (e) {}

  var sorted = cards.slice();
  if (order === 'latest') {
    sorted.sort(function (a, b) { return num(b, 'data-no') - num(a, 'data-no'); });
  } else if (order === 'written') {
    sorted.sort(function (a, b) { return num(a, 'data-no') - num(b, 'data-no'); });
  } else {
    sorted.sort(function (a, b) { return num(a, 'data-order') - num(b, 'data-order'); });
  }
  sorted.forEach(function (c) { grid.appendChild(c); });

  // 카테고리별 개수 표시
  filterBtns.forEach(function (b) {
    var cat = b.getAttribute('data-filter');
    var count = cat === 'all'
      ? cards.length
      : cards.filter(function (c) { return c.getAttribute('data-cat') === cat; }).length;
    var slot = b.querySelector('span');
    if (slot) slot.textContent = count;
  });

  // 카테고리 필터
  function applyFilter(cat) {
    var shown = 0;
    cards.forEach(function (c) {
      var hit = cat === 'all' || c.getAttribute('data-cat') === cat;
      c.hidden = !hit;
      if (hit) shown++;
    });
    filterBtns.forEach(function (b) {
      var on = b.getAttribute('data-filter') === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (empty) empty.hidden = shown !== 0;
  }

  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      applyFilter(b.getAttribute('data-filter'));
    });
  });

  applyFilter('all');
})();
