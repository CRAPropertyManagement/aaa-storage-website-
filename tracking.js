/* Google Ads conversion tracking — AAA Self Storage Lehi
 * - Call clicks (tel: links)  -> "Website call click"
 * - Text clicks (sms: links)  -> "Website text click"
 * - Lead forms                -> fired on thank-you.html (see that page)
 */
(function () {
  var AW_ID = 'AW-17500495758';
  var CALL_LABEL = 'f4ZUCPy2rccdEI6_8ZhB';
  var TEXT_LABEL = 'f4ZUCPy2rccdEI6_8ZhB';

  function fire(label) {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', 'conversion', {
      send_to: AW_ID + '/' + label,
      transport_type: 'beacon'
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = (a.getAttribute('href') || '').toLowerCase();
    // Only the AAA line counts; the property management office line (801) is not an AAA lead
    if (href.indexOf('tel:') === 0 && href.indexOf('18013500105') === -1) fire(CALL_LABEL);
    else if (href.indexOf('sms:') === 0) fire(TEXT_LABEL);
  }, true);
})();
