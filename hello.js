// Пробний скрипт: лише показує плашку «загружено» на сторінці.
(function () {
  var old = document.getElementById('uisp-hello');
  if (old) old.remove();
  var d = document.createElement('div');
  d.id = 'uisp-hello';
  d.textContent = '✅ Загружено · ' + location.hostname + ' · ' + new Date().toLocaleTimeString();
  d.style.cssText =
    'position:fixed;left:8px;right:8px;top:8px;z-index:2147483647;padding:12px 14px;' +
    'background:#16a34a;color:#fff;font:600 15px/1.3 -apple-system,sans-serif;' +
    'border-radius:10px;box-shadow:0 4px 16px rgba(0,0,0,.3)';
  d.onclick = function () { d.remove(); };
  document.body.appendChild(d);
})();
