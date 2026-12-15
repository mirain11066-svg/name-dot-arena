// Stand-in for @space/privileged in the standalone server.
// Inside Muse this reads a bundled illustration file from the
// host; outside, the standalone server's executePrivileged
// reads client/src/assets itself, so only the contract names
// need to exist here.

export const privileged = {
  readBundledArt: { name: "readBundledArt" },
  readGeneratorEnv: { name: "readGeneratorEnv" },
  putCanonicalArt: { name: "putCanonicalArt" },
};
