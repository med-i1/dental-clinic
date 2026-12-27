/*
 * Static GitHub Pages preview shim.
 * The full project validates and stores bookings through Next.js API routes.
 * A static export cannot run those routes, so return the same "not_configured"
 * response the app already handles and shows to visitors.
 */
(function () {
  if (typeof window.fetch !== "function") return;
  var originalFetch = window.fetch.bind(window);
  window.fetch = function (input, init) {
    var url = typeof input === "string" ? input : (input && input.url) || "";
    if (/\/api\/(appointments|contact)\/?(\?.*)?$/.test(url)) {
      return Promise.resolve(new Response(
        JSON.stringify({ ok: false, code: "not_configured" }),
        { status: 503, headers: { "Content-Type": "application/json" } }
      ));
    }
    return originalFetch(input, init);
  };
})();
