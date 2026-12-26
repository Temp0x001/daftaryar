const sections = ['about', 'tools', 'guides', 'calendar', 'stories', 'software', 'ideas'];
const posts = Object.keys(import.meta.glob('../posts/*.md')).map(
  (file) => file.split('/').pop().slice(0, -3),
);

export function GET({ site }) {
  const base = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), site);
  const routes = ['', ...sections, ...posts.sort()];
  const entries = routes.map((route) => {
    const url = new URL(route ? encodeURIComponent(route) + '/' : '', base);
    return '  <url><loc>' + url.href + '</loc></url>';
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join(String.fromCharCode(10));
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
