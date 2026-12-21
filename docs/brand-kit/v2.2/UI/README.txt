Revent UI library • Edition 2.2

Open UI/index.html from the extracted kit. Switch language and theme before copying. The gallery shell is English. The examples support English and Arabic. All activities, statuses and counts are illustrative. The examples run locally without a backend.

1. Include these once in a page at the root of the extracted kit.

<link rel="stylesheet" href="Components/brand.css">
<link rel="stylesheet" href="UI/ui.css">
<script src="UI/ui.js" defer></script>

2. Choose Copy HTML for the desired example. Paste the snippet into your page. Keep the .rv.ui wrapper. The copy button generates unique IDs for each copy. The Code panel shows the original names. Use a fresh copy for each instance. Snippets with agent artwork assume a page in UI/ and reference ../Artwork/Web/. For a root-level page change those URLs to Artwork/Web/. Keep Fonts/, Source/palette.css and the relative paths used by the stylesheets.

3. Replace sample content with your own data and labels. Use textContent for untrusted values. For a table, keep each record as a tbody row, match data-status values to filter options and set data-size for page length. The standalone paginator uses data-count and data-size. It emits the selected page so the host can load its records. The example table paginates its own rows.

4. For dynamically inserted content call ReventUI.mount(container). Before removing it call ReventUI.unmount(container). Use data-theme="light" or "dark" and lang="en" dir="ltr" or lang="ar" dir="rtl". Listen for bubbling revent:change events on your container. The event detail has action and value fields. Actions include page (one-based), tab (zero-based), period, select, progress, confirm and toggle. Connect your application handlers before using a demo approval or sample action in production.

5. Test with the keyboard. Use arrows or Home and End for tabs. Use Escape to dismiss overlays. Toast notifications expire after six seconds, pausing on hover or keyboard focus. Use a persistent alert for critical information. The mobile table region scrolls horizontally. The gallery uses native dialog, modern CSS and JavaScript, with no package installation needed.

The Forms folder contains the companion form controls, field states and local validation examples. Review Arabic copy before public release.
