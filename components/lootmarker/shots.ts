// Real app screenshots. Drop files into public/moa63/screenshots/ and add
// entries here; the gallery section on the landing page appears once this list
// is not empty. Until then the section stays hidden: no mock-ups stand in for
// the app. The captions live in content/lootmarker-copy.ts (galCaptions), one
// per shot in the same order. Planned order, 6.9" iPhone with the 2.5 × 3.5 in card:
//   1 Home / Cover Flow · 2 Capture and cut-out · 3 Card front and back (map)
//   4 Home magazine · 5 Collections grid · 6 Print sheet preview
export type Shot = { src: string; w: number; h: number };

export const SHOTS: Shot[] = [
  // { src: "/moa63/screenshots/01-home.png", w: 1320, h: 2868 },
];

export const HAS_SHOTS = SHOTS.length > 0;
