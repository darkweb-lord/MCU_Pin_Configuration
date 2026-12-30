/* Shared behaviour for the PIC pin maps: theme switch, top bar, footer and print.
   The STM32 page has its own bar and theme switch, so this script does nothing there. */
(function () {
  if (document.querySelector('.mast')) return;
  var KEY = 'mcu-theme', html = document.documentElement, stored = 'auto';
  try { stored = localStorage.getItem(KEY) || 'auto'; } catch (e) {}
  function apply(m) { if (m === 'auto') html.removeAttribute('data-theme'); else html.setAttribute('data-theme', m); }
  apply(stored);
  var modes = ['auto', 'light', 'dark'], labels = { auto: 'Auto', light: 'Light', dark: 'Dark' };
  var bar = document.createElement('div');
  bar.className = 'mcu-top';
  bar.innerHTML = '<span><b></b></span><span class="mcu-tools">' +
    '<span class="mcu-seg" role="group" aria-label="Theme">' +
    modes.map(function (m) { return '<button type="button" data-mode="' + m + '" aria-pressed="' + (m === stored) + '">' + labels[m] + '</button>'; }).join('') +
    '</span><button type="button" class="mcu-print">Print</button></span>';
  bar.querySelector('b').textContent = document.body.dataset.brand || '';
  document.body.insertBefore(bar, document.body.firstChild);
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mode]');
    if (b) {
      stored = b.dataset.mode; apply(stored);
      try { localStorage.setItem(KEY, stored); } catch (x) {}
      bar.querySelectorAll('[data-mode]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    }
    if (e.target.closest('.mcu-print')) window.print();
  });
  var foot = document.createElement('footer');
  foot.className = 'mcu-foot';
  foot.textContent = 'Check every assignment against the datasheet and reference manual before you design hardware.';
  document.body.appendChild(foot);
})();
