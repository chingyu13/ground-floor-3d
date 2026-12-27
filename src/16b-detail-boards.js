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
            ? m => paintBoards(m.group, 'cream', 'walnut', 'page')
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
