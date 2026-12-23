/* The open call is one page: the page "Take part" of the main site, and the Park from the air under it.
   The houses have no pages of their own here, so they are shown and lead nowhere. */
(() => {
const V = window.VAC, { $, $$, PAGE } = V.site, part = PAGE.part;
PAGE.part = () => { part(); V.siteList($('.sites'), ['4', '2', '7', '13', '110']); V.air($('.air'), null, ''); $$('.sites a,.air a').forEach(a => a.removeAttribute('href')); };
})();
