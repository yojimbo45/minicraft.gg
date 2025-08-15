/**
 * Lightweight Weatheo widget loader
 * – Adds support for ?theme=light|dark|blue
 * – Passes all config to the server API
 * – No external dependencies
 *
 * Usage example:
 *   <div id="weatheo_1"
 *        a='{"city":"Paris","t":"daily","theme":"blue","u":"metric"}'></div>
 *   <script async src="https://weatheo.com/widget.js"></script>
 */

(function () {
  const containers = document.querySelectorAll('[id^="weatheo_"]');

  containers.forEach((el) => {
    /* 1. Read JSON config -------------------------------------------------- */
    const raw = el.getAttribute('a');
    if (!raw) {
      el.innerHTML =
        '<p style="color:gray;text-align:center">Missing widget config.</p>';
      return;
    }

    let cfg;
    try {
      cfg = JSON.parse(raw);
    } catch (e) {
      console.error('Invalid JSON in widget attribute', e);
      el.innerHTML =
        '<p style="color:gray;text-align:center">Invalid widget configuration.</p>';
      return;
    }

    const city  = cfg.city  ?? 'Paris';
    const lang  = cfg.lang  ?? 'en';
    const units = cfg.u     ?? 'metric';
    const type  = cfg.t     ?? 'hourly';
    const theme = cfg.theme ?? 'light'; // NEW

    /* 2. Ask the Weatheo API for HTML/CSS ---------------------------------- */
    const body = new URLSearchParams({ city, lang, units, type, theme }).toString();

    fetch('https://weatheo.com/api/widget', {
      method : 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body
    })
      .then((r) => {
        if (!r.ok) throw new Error('Fetch failed');
        return r.json();
      })
      .then(({ html, style, jsCode }) => {
        if (style) {
          const styleTag = document.createElement('style');
          styleTag.textContent = style;
          document.head.appendChild(styleTag);
        }

        el.innerHTML = html;

        if (jsCode) {
          const script = document.createElement('script');
          script.textContent = jsCode;
          document.body.appendChild(script);
        }
      })
      .catch((err) => {
        console.error('Weatheo widget error:', err);
        el.innerHTML =
          '<p style="color:gray;text-align:center">Failed to load weather.</p>';
      });
  });
})();
