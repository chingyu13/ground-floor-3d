// the detail pages and the 施工圖 show the real boards too
for (const key in DETAILS) {
  const paint =
    key === 'tv_ver2'
      ? m => tvBoards(m.group, 'page')
      : key === 'tool'
        ? m => paintBoards(m.group, 'beige', 'andalusia', 'page')
        : key === 'coat_testing'
          ? m => paintBoards(m.group, 'cream', 'redoak', 'page')
          : key === 'divider'
            ? m => paintBoards(m.group, 'walnut', 'walnut', 'page', o => m.doors.some(d => d.leaf === o) && 'cream') // walnut inside too (owner 2026-12-28); the fluted board's own back is white
            : null;
  if (!paint) continue;
  const build = DETAILS[key].build;
  DETAILS[key].build = (...a) => {
    const m = build(...a);
    paint(m);
    for (const d of m.doors) d.mat = d.leaf.material; // the see-through switch puts this back
    return m;
  };
}
