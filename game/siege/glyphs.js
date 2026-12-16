// Small, single-colour sigils keep the same silhouette at every display density.
const marks={
 knight:'<path d="M12 3 3 6v5c0 4.6 4.5 8 9 10 4.5-2 9-5.4 9-10V6zM12 6v12M7 9l5 3 5-3"/>',
 mage:'<path d="m12 1 2.5 8.5L22 12l-7.5 2.5L12 23l-2.5-8.5L2 12l7.5-2.5zM5 5l1.7 1.7M19 5l-1.7 1.7M5 19l1.7-1.7M19 19l-1.7-1.7"/>',
 titan:'<path d="m2 4 5 4 5-3 5 3 5-4-2.5 10-3.5 2-1 4-3 2-3-2-1-4-3.5-2zM7 11l3 2m7-2-3 2m-2 4v4"/>',
 undo:'<path d="M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2"/>',
 clear:'<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>',
 gear:'<path d="M8 3 2 6l2 6 3-1-1 7 6 3 6-3-1-7 3 1 2-6-6-3q-4 8-8 0zM8 12l4 3 4-3m-4 3v6"/>',
 coin:'<circle cx="12" cy="12" r="9"/><path d="m12 6 4 6-4 6-4-6z"/>',
 gem:'<path d="M2 9 7 4h10l5 5-10 12zM2 9h20M9 9l3-5 3 5-3 12z"/>',
 wing:'<path d="M12 19 8 9 1 5l3 8 5 2M12 19l4-10 7-4-3 8-5 2M12 6v3"/>',
 go:'<path d="m6 4 8 8-8 8m8-16 8 8-8 8"/>',
 rage:'<path d="M12 22C3 22 2 12 7 8l1 4c3-3 4-7 3-10 6 4 6 9 6 10l2-4c5 9-1 14-7 14zM9 20l3-6 3 6"/>',
 heal:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>'
}
export const glyph=name=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round">'+marks[name]+'</svg>'
