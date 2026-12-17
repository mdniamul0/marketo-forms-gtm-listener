/* Marketo Forms listener by MD Niamul - mdniamul.com */
(function () {
  if (window.__mdnMarketoBasic) return;          // tag added twice: run once
  window.__mdnMarketoBasic = true;
  window.dataLayer = window.dataLayer || [];

  var lastPush = {};                              // form id -> time of last push

  function onSuccess(form) {
    return function () {
      var id = '';
      try { id = String(form.getId() || ''); } catch (e) {}
      var now = new Date().getTime();
      if (lastPush[id] && now - lastPush[id] < 1500) return;   // double-fire guard
      lastPush[id] = now;
      window.dataLayer.push({
        event: 'marketo_form_submit',
        form_id: id,
        page_path: window.location.pathname
      });
      // no "return false": Marketo keeps its normal thank-you page or message
    };
  }

  function bind(MktoForms2) {
    MktoForms2.whenReady(function (form) {
      if (!form || form.__mdnBound || typeof form.onSuccess !== 'function') return;
      form.__mdnBound = true;
      form.onSuccess(onSuccess(form));
    });
  }

  // Marketo's forms2.js can load before or after GTM, so wait for it
  var tries = 0;
  (function waitForMarketo() {
    if (window.MktoForms2 && typeof window.MktoForms2.whenReady === 'function') return bind(window.MktoForms2);
    if (++tries < 60) setTimeout(waitForMarketo, 500);   // up to 30 seconds
  })();
})();
