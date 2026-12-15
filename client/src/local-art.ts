// Abolished 2026-12-15 (player rule: 仮イラスト禁止).
//
// This file used to paint a procedural dot-art scene on a
// canvas and pass it off as the card's illustration on the
// GitHub Pages build. That is gone, in every build: a card
// is output only after its real generated illustration is
// completely generated and loaded (see real-art.ts), and
// generation failure keeps the card hidden behind a retry
// instead of ever showing a stand-in.
//
// The file remains only so the GitHub export overwrites the
// old generator in the public repository; nothing imports
// it.
export {};
