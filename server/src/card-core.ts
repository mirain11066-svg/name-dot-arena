// @ts-nocheck
// Deterministic character generation: the same name always summons the same
// character. A FNV-1a hash of the name seeds a mulberry32 PRNG that derives
// class, element, rarity, stats, skills, epithet and pixel-art appearance.

export type Rarity = "normal" | "rare" | "sr" | "ultra" | "legend" | "lr";
// nda-sp-abolish-v1: SP/SPLR abolished. Legacy stored codes
// normalize on read: sp->ultra, splr->lr, super->sr.
export function normalizeRarity(r: string | null | undefined): Rarity {
  if (r === "sp") return "ultra";
  if (r === "splr") return "lr";
  if (r === "super") return "sr";
  return (["normal","rare","sr","ultra","legend","lr"].includes(r ?? "") ? r : "normal") as Rarity;
}

// nda-internal-text-strip-v1: 内部マーカー・コメント断片・
// ファイル名がカード名/二つ名/わざ名/説明文に混ざっても、
// 表示・保存・引き継ぎのどこでも出ないよう落とす。
// bare=true は説明文・二つ名用で、裸の nda-xxx-vN や
// ファイル名トークンも落とす。名前系は bare=false で
// コメント断片だけ落とし、正規の名前は変えない。
export function stripInternalMarkers(
  t: string | null | undefined,
  bare = false,
): string {
  if (!t) return "";
  let out = t
    .replace(/\s*\/\*[^*]*\*\//g, "")
    .replace(/\s*\/\/\s*nda-[\w-]*.*$/gm, "")
    .replace(/\s*\/\/\s*[A-Za-z][\w.-]*\.(?:tsx?|jsx?|mjs|cjs|json|css)\b.*$/gm, "");
  if (bare) {
    out = out
      .replace(/\s*[（(]\s*nda-[a-z0-9]+(?:-[a-z0-9]+)*\s*[）)]/g, "")
      .replace(/\s*\bnda-[a-z0-9]+(?:-[a-z0-9]+)+\b/g, "")
      .replace(/\s*\b[\w-]+\.(?:tsx|ts|jsx|js|mjs|cjs)\b/g, "");
  }
  return out.replace(/[ \t]{2,}/g, " ").trim();
}
export function stripCardTextFields<T extends Record<string, unknown>>(card: T): T {
  if (!card || typeof card !== "object") return card;
  const out: Record<string, unknown> = { ...card };
  for (const k of ["name", "skill1Name", "skill2Name", "abilityName"]) {
    if (typeof out[k] === "string") out[k] = stripInternalMarkers(out[k] as string);
  }
  for (const k of ["epithet", "skill1Desc", "skill2Desc", "abilityDesc"]) {
    if (typeof out[k] === "string") out[k] = stripInternalMarkers(out[k] as string, true);
  }
  return out as T;
}

export type BodyForm =
  | "humanoid"
  | "slime"
  | "dragon"
  | "beast"
  | "bird"
  | "serpent"
  | "golem"
  | "ghost"
  | "fish"
  | "octopus"
  | "plant"
  | "robot"
  | "cat"
  | "sushi_nigiri"
  | "sushi_maki"
  | "shrimp";

export interface Appearance {
  species?: string; // "pikachu" renders the dedicated pixel-art sprite
  form?: BodyForm; // body shape of the sprite; absent = derived from the name
  skin: string;
  hairStyle: number; // 0..5
  hair: string;
  primary: string;
  secondary: string;
  accent: string;
  headgear: string; // none | helmet | hood | hat | crown | circlet | horns | mask | horned
  weapon: string; // sword | staff | bow | dagger | spear | mace | flask | greatsword
  back: string; // none | cape | wings
  eye: string;
  gender?: "male" | "female"; // nda-first-gender-v1 最初の1体だけ
  customArtInstruction?: string; // nda-orica-custom-art-v1 初回オリカだけ・イラスト指示（仕様には影響しない）
  originalForced?: boolean;
}

// The card's stage design: background gradient + pattern and the floating
// effect that drifts over the card face. The AI designs these from the
// name just like the character; the seeded fallback derives them from the
// element so they never contradict it.
export interface CardScene {
  bgTop: string;
  bgBottom: string;
  pattern: "rays" | "stars" | "waves" | "flames" | "aurora" | "vortex" | "grid" | "rings";
  effect: "sparkles" | "embers" | "bubbles" | "snow" | "leaves" | "petals" | "bolts" | "motes" | "none";
  effectColor: string;
}

export const DEFAULT_SCENE: CardScene = {
  bgTop: "#232c4a",
  bgBottom: "#0a0f24",
  pattern: "stars",
  effect: "sparkles",
  effectColor: "#c8ccd8",
};

export const ELEMENT_SCENES: Record<string, CardScene> = {
  fire: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  flame: { bgTop: "#4a1408", bgBottom: "#150705", pattern: "flames", effect: "embers", effectColor: "#f47a2a" },
  water: { bgTop: "#0a2f5e", bgBottom: "#030f1f", pattern: "waves", effect: "bubbles", effectColor: "#5ab8f4" },
  wind: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  forest: { bgTop: "#0d3d33", bgBottom: "#051713", pattern: "aurora", effect: "leaves", effectColor: "#5ad2c8" },
  thunder: { bgTop: "#33300e", bgBottom: "#100e04", pattern: "rays", effect: "bolts", effectColor: "#f4c92f" },
  light: { bgTop: "#4d3d10", bgBottom: "#171106", pattern: "rays", effect: "sparkles", effectColor: "#ffe9a8" },
  dark: { bgTop: "#27124d", bgBottom: "#090514", pattern: "stars", effect: "motes", effectColor: "#9a5cf0" },
  normal: { bgTop: "#2b3040", bgBottom: "#0c0f16", pattern: "stars", effect: "sparkles", effectColor: "#c8ccd8" },
  metal: { bgTop: "#3a4256", bgBottom: "#10141f", pattern: "grid", effect: "sparkles", effectColor: "#c7d0e0" },
  lovely: { bgTop: "#5e2340", bgBottom: "#1c0814", pattern: "stars", effect: "petals", effectColor: "#ff9ec7" },
  horror: { bgTop: "#2e2140", bgBottom: "#0d0716", pattern: "stars", effect: "motes", effectColor: "#b8a6e0" },
  brave: { bgTop: "#4d2c07", bgBottom: "#170d02", pattern: "rays", effect: "sparkles", effectColor: "#f5821f" },
  battle: { bgTop: "#4a3016", bgBottom: "#170d04", pattern: "rays", effect: "embers", effectColor: "#d98a3a" },
  faker: { bgTop: "#33224d", bgBottom: "#0d0716", pattern: "vortex", effect: "motes", effectColor: "#c9a0e8" },
  creepy: { bgTop: "#2e2140", bgBottom: "#0d0818", pattern: "vortex", effect: "motes", effectColor: "#b39ddb" },
  dragon: { bgTop: "#2c1a5e", bgBottom: "#0d0618", pattern: "rays", effect: "embers", effectColor: "#9a7bff" },
  earth: { bgTop: "#4a3410", bgBottom: "#170f04", pattern: "rings", effect: "motes", effectColor: "#e8c85a" },
  ice: { bgTop: "#16405e", bgBottom: "#04101c", pattern: "stars", effect: "snow", effectColor: "#bfeaff" },
};

export function sceneForElement(elementId: string): CardScene {
  return ELEMENT_SCENES[elementId] ?? DEFAULT_SCENE;
}

// ---- Generated card illustrations ----------------------------------------
// Every non-fixed card gets one AI-generated illustration, made from the
// meaning of its name and stored under that name (see generateCardArt in
// actions.ts), so the same name always shows the same picture at full
// quality. The illustration is a complete opaque scene — the character
// standing in a place that fits it — never a transparent cut-out, so no
// colour is ever keyed away. The place is picked from the pattern table
// below: each element has an affinity list, and the name's hash chooses
// within it (and across the whole table for unlisted elements), which
// keeps the choice stable per name. The table is the seed of the
// pattern library: it now holds one hundred ninety places (twenty of
// them dragon-themed, twenty vegetable-themed and fifty
// animal-themed), and because a
// pattern is just data (place + palette + weather/time variants can be
// layered on later), it is built to grow past a thousand patterns.
export const ART_SCENE_PATTERNS = [
  { id: "forest-temple", place: "a mossy ancient temple deep in a lush forest, sunbeams falling through the canopy" },
  { id: "lighthouse-coast", place: "a rocky coast with a lighthouse at sunset, waves crashing against the rocks" },
  { id: "snow-peak", place: "a snowy mountain summit above a sea of clouds under a clear dawn sky" },
  { id: "desert-ruins", place: "an oasis among ancient desert ruins, palm trees and golden dunes" },
  { id: "sky-islands", place: "floating islands in a bright sky, waterfalls pouring off their edges into the clouds" },
  { id: "volcano-cave", place: "a volcanic cave with glowing lava rivers, embers drifting in the hot air" },
  { id: "deep-sea", place: "a deep-sea shrine among coral reefs and rising bubbles, rays of light from the surface" },
  { id: "sakura-shrine", place: "a shrine path lined with cherry blossom trees in full bloom, petals drifting" },
  { id: "neon-city", place: "a neon-lit futuristic city street at night, reflections on wet asphalt" },
  { id: "starfield-plain", place: "a grassy plain under a starry night sky with a bright milky way" },
  { id: "castle-library", place: "a grand old castle library with towering bookshelves and warm lamplight" },
  { id: "rainbow-falls", place: "a lush green valley with a great waterfall and a rainbow in its mist" },
  { id: "bamboo-grove", place: "a bamboo grove path with soft green light filtering through tall stalks" },
  { id: "autumn-valley", place: "a valley of blazing red maple trees beside a clear stream in autumn" },
  { id: "sunflower-field", place: "an endless sunflower field under a blazing summer sky" },
  { id: "lavender-hill", place: "rolling hills of purple lavender under a soft evening sky" },
  { id: "misty-swamp", place: "a misty swamp with twisted trees, glowing mushrooms and fireflies" },
  { id: "crystal-cavern", place: "a crystal cavern with giant glowing gemstones and an underground lake" },
  { id: "ancient-arena", place: "an ancient stone arena ringed by towering statues and banners" },
  { id: "harbor-market", place: "a lively harbor market at dawn, fishing boats and colorful stalls" },
  { id: "train-crossing", place: "a countryside train crossing at golden hour, a red train passing in the distance" },
  { id: "rooftop-garden", place: "a rooftop garden above a city at dusk, string lights and potted plants" },
  { id: "ice-fjord", place: "an ice fjord with floating icebergs and a pale aurora in a twilight sky" },
  { id: "jungle-ruins", place: "a hidden jungle ruin pool, stone faces carved into the cliffs and parrots in the trees" },
  { id: "clockwork-city", place: "a clockwork steampunk city of brass gears, steam pipes and airships" },
  { id: "moonlit-cemetery", place: "a moonlit old cemetery with crooked gravestones and drifting fog" },
  { id: "haunted-mansion", place: "the hall of a haunted mansion, flickering candles and a grand staircase" },
  { id: "candy-land", place: "a candy land of lollipop trees, a chocolate river and gumdrop hills" },
  { id: "toy-room", place: "a giant toy room with wooden blocks, a toy train and a sunny window" },
  { id: "sushi-restaurant", place: "a cozy sushi restaurant counter at night, warm lantern light and wooden boards" },
  { id: "farm-village", place: "a peaceful farm village with rice paddies and a water wheel at sunrise" },
  { id: "hot-spring", place: "an open-air hot spring among rocks and pine trees, steam rising under the stars" },
  { id: "thunderstorm-plain", place: "a stormy plain under dark thunderclouds, lightning striking in the distance" },
  { id: "solar-eclipse", place: "a rocky plateau under a total solar eclipse, the corona blazing in a dark sky" },
  { id: "meteor-shore", place: "a night shore where a meteor shower rains over calm waves" },
  { id: "dragon-nest", place: "a dragon's nest of gold and bones on a cliff high above the clouds" },
  { id: "fairy-ring", place: "a fairy ring of mushrooms in a moonlit glade, tiny lights dancing in the air" },
  { id: "pirate-cove", place: "a pirate cove with a wrecked galleon, treasure chests and palm trees" },
  { id: "space-station", place: "the deck of a space station with the Earth shining through a huge window" },
  { id: "cyber-shrine", place: "a cyber shrine where neon torii gates reflect on a digital pond" },
  { id: "paper-theater", place: "a paper-theater stage of layered cut-paper hills and a painted round sun" },
  { id: "mirror-lake", place: "a perfectly still mirror lake reflecting mountains and a huge full moon" },
  { id: "windmill-hill", place: "a hill of windmills and tulip fields under fast-moving clouds" },
  { id: "coral-palace", place: "a coral palace under the sea with tropical fish and swaying kelp" },
  { id: "magma-forge", place: "a dwarven magma forge with glowing anvils and rivers of molten metal" },
  { id: "frozen-temple", place: "a frozen temple of ice pillars and blue flames in a silent snowfield" },
  { id: "cloud-sea-port", place: "a port above a sea of clouds, sky ships moored to wooden piers" },
  { id: "battlefield-dawn", place: "a battlefield plain at dawn, banners planted in the earth and embers in the air" },
  { id: "dojo-courtyard", place: "a quiet dojo courtyard with a single pine tree and raked gravel" },
  { id: "starlit-observatory", place: "an old observatory dome open to a sky full of constellations" },
  { id: "mushroom-village", place: "a village of giant mushroom houses in a glowing forest clearing" },
  { id: "desert-caravan", place: "a camel caravan crossing golden dunes beneath a huge setting sun" },
  { id: "frozen-waterfall", place: "a frozen waterfall of blue ice beside a snow-covered pine forest" },
  { id: "emerald-canyon", place: "a deep emerald canyon with a winding river far below" },
  { id: "lotus-pond", place: "a lotus pond at dawn, pink blossoms and dragonflies over still water" },
  { id: "glass-greenhouse", place: "a Victorian glass greenhouse full of tropical plants and butterflies" },
  { id: "night-circus", place: "a night circus of striped tents, string lights and a glowing ferris wheel" },
  { id: "abandoned-station", place: "an abandoned countryside station overgrown with ivy and wildflowers" },
  { id: "sky-lighthouse", place: "a lighthouse on a floating rock above a sea of clouds at dusk" },
  { id: "volcanic-island", place: "a volcanic island beach of black sand beneath a smoking cone" },
  { id: "kelp-forest", place: "a towering kelp forest with sun rays slanting through green water" },
  { id: "samurai-castle", place: "a Japanese castle town in spring, stone walls and a quiet moat" },
  { id: "western-town", place: "a dusty western frontier town under a blazing midday sun" },
  { id: "aurora-steppe", place: "an open steppe under a dancing green aurora and bright stars" },
  { id: "misty-gorge", place: "a misty river gorge crossed by a swaying rope bridge" },
  { id: "glowworm-cave", place: "a cave ceiling lit by thousands of blue glowworms above dark water" },
  { id: "sunken-ship", place: "the deck of a sunken ship, treasure spilling from a broken hull in shafts of light" },
  { id: "moon-garden", place: "a silver moon garden of white flowers under a huge full moon" },
  { id: "lantern-festival", place: "a river festival of hundreds of floating paper lanterns at dusk" },
  { id: "tea-fields", place: "rolling green tea fields under thin morning mist" },
  { id: "meteor-crater", place: "a glowing meteor crater lake under a starry sky" },
  { id: "sky-whale", place: "a sky ocean at sunset where a giant gentle whale swims among the clouds" },
  { id: "clock-tower-square", place: "an old clock-tower square with cobblestones and market stalls" },
  { id: "wind-chime-street", place: "a quiet shopping street with wind chimes and noren curtains in summer" },
  { id: "firefly-river", place: "a summer riverbank where countless fireflies drift over the water" },
  { id: "pumpkin-patch", place: "a pumpkin patch at harvest dusk with scarecrows and orange fields" },
  { id: "snow-festival", place: "a snow festival of giant illuminated ice sculptures at night" },
  { id: "savanna-tree", place: "a lone acacia tree on a golden savanna at sunset, giraffes in the distance" },
  { id: "mangrove-delta", place: "a mangrove delta with twisted roots standing in emerald water" },
  { id: "rice-terraces", place: "terraced rice fields reflecting a pink dawn sky" },
  { id: "lunar-surface", place: "the surface of the moon, grey craters and the Earth shining in a black sky" },
  { id: "mars-colony", place: "a Mars colony dome with red dust plains stretching outside" },
  { id: "starlight-desert", place: "a desert under the Milky Way, stone arches silhouetted against the stars" },
  { id: "iceberg-lagoon", place: "a turquoise iceberg lagoon with drifting white icebergs" },
  { id: "wisteria-tunnel", place: "a tunnel of hanging purple wisteria flowers over a garden path" },
  { id: "hydrangea-temple", place: "a temple garden of blue hydrangeas glistening in gentle rain" },
  { id: "floating-market", place: "a floating market of wooden boats piled with fruit at dawn" },
  { id: "canal-town", place: "a canal town with gondolas and pastel houses at golden hour" },
  { id: "stormy-cliffs", place: "stormy sea cliffs with a lone stone tower under dark clouds" },
  { id: "world-tree", place: "the roots of a colossal ancient world tree, glowing sap and hanging vines" },
  { id: "sky-temple", place: "a sky temple of giant bronze bells floating above the clouds" },
  { id: "dragon-bridge", place: "a bridge shaped like a great dragon arching over a misty bay" },
  { id: "oasis-night", place: "a desert oasis under a full moon, palms reflected in still water" },
  { id: "moss-garden", place: "a quiet moss garden with stone lanterns and maple shade" },
  { id: "haunted-school", place: "an old school corridor at dusk, long shadows and dusty light" },
  { id: "haunted-theater", place: "an abandoned theater with a torn red curtain and a single spotlight" },
  { id: "gingerbread-village", place: "a gingerbread village in gentle snow, candy lamps glowing warm" },
  { id: "aquarium-tunnel", place: "an aquarium tunnel surrounded by sharks, rays and silver fish" },
  { id: "thunder-shrine", place: "a cliff-top shrine under a raging lightning storm" },
  { id: "rainbow-bridge", place: "a rainbow bridge arcing across the sky between cloud islands" },
  { id: "dragon-hoard", place: "a cavern vault heaped with gold coins, jewels and ancient crowns, warm light glinting off a sleeping dragon's treasure" },
  { id: "dragon-graveyard", place: "a misty valley of colossal dragon bones, a great ribcage arching over a still black lake" },
  { id: "dragon-shrine-gate", place: "a mountain shrine gate guarded by two stone dragon statues, incense smoke curling in the wind" },
  { id: "wyvern-cliffs", place: "jagged sea cliffs where wyverns nest in the rock, waves crashing far below under a storm sky" },
  { id: "dragon-egg-hollow", place: "a warm hollow of giant speckled dragon eggs nestled in glowing embers and dry grass" },
  { id: "ryugu-palace", place: "an undersea dragon king's palace of coral towers and pearl gates, currents swirling with light" },
  { id: "dragon-gate-falls", place: "a towering waterfall where golden carp leap toward a dragon gate at its crest, mist and rainbows below" },
  { id: "ice-dragon-lair", place: "a glacier cave with glittering blue ice scales on its walls and a frozen lake glowing pale" },
  { id: "storm-dragon-spire", place: "a lone rock spire above the clouds where storm clouds coil like a dragon, lightning crawling through them" },
  { id: "dragonback-ridge", place: "a mountain ridge shaped like a sleeping dragon's spine, pine trees growing along its back at dawn" },
  { id: "dragon-pearl-pond", place: "a moonlit pond where a glowing dragon pearl rests among lotus leaves under a full moon" },
  { id: "dragon-skyport", place: "a sky port of wooden perches and tall banners where dragon riders launch into the sunset" },
  { id: "obsidian-dragon-keep", place: "a black obsidian keep on a lava field, dragon banners snapping in the hot wind" },
  { id: "dragon-fossil-canyon", place: "a canyon dig site where a colossal dragon fossil emerges from red rock, lanterns strung overhead" },
  { id: "dragon-cloud-sea", place: "a sea of clouds at sunrise where long eastern dragons weave between floating peaks" },
  { id: "dragon-scale-forest", place: "a forest of trees with shimmering scale-patterned bark, embers drifting like fireflies" },
  { id: "dragon-throne-ruins", place: "the ruined throne hall of an ancient dragon king, a cracked stone throne under a shaft of light" },
  { id: "dragon-lava-nest", place: "a nest of black rock on a glowing lava lake, heat shimmering over the molten stone" },
  { id: "dragon-aurora-fjord", place: "an arctic fjord under a green aurora shaped like a soaring dragon" },
  { id: "dragon-bell-tower", place: "a cliff-top bell tower whose great bell is cast with a coiling dragon, sunset over the valley below" },
  { id: "veg-tomato-greenhouse", place: "a glass greenhouse of towering tomato vines heavy with ripe red tomatoes, morning light streaming through the panes" },
  { id: "veg-carrot-patch", place: "a carrot patch at sunrise, feathery green tops in neat rows and bright orange roots peeking from dark soil" },
  { id: "veg-cabbage-field", place: "a rolling cabbage field of huge blue-green heads under a wide summer sky, dew sparkling on the leaves" },
  { id: "veg-corn-maze", place: "a towering cornfield maze at golden hour, golden tassels swaying above a winding dirt path" },
  { id: "veg-potato-hill", place: "a potato hill farm with pale purple potato blossoms and freshly turned earth under soft clouds" },
  { id: "veg-eggplant-garden", place: "a garden of glossy purple eggplants hanging under broad leaves, fireflies beginning to glow at dusk" },
  { id: "veg-cucumber-trellis", place: "a cucumber trellis tunnel of yellow blossoms and curling tendrils over a shaded garden path" },
  { id: "veg-pepper-field", place: "a chili pepper field blazing with red, orange and yellow peppers under a hot midday sun" },
  { id: "veg-broccoli-forest", place: "a miniature forest of giant broccoli trees with dense green canopies over a mossy floor" },
  { id: "veg-daikon-field", place: "a daikon radish field of great white roots rising from the soil in a row at dawn, green tops catching the light" },
  { id: "veg-sweet-potato-vines", place: "a sweet potato vine field, heart-shaped leaves carpeting red earth dotted with pale purple flowers" },
  { id: "veg-giant-pumpkin", place: "a giant pumpkin vine patch with leaves like umbrellas and one enormous orange pumpkin glowing at its heart" },
  { id: "veg-lettuce-rows", place: "neat rows of frilly green and purple lettuce glistening after rain under a bright rainbow" },
  { id: "veg-pea-arch", place: "a garden arch woven with sweet pea vines, pink and white blossoms and curling green pods overhead" },
  { id: "veg-bean-teepee", place: "a bean-pole teepee garden, scarlet runner beans climbing to a point under a clear blue sky" },
  { id: "veg-squash-blossom", place: "a squash blossom garden of huge golden flowers and broad silver-flecked leaves, bees drifting in warm light" },
  { id: "veg-beet-garden", place: "a beetroot garden of deep magenta roots and crimson-veined leaves in rich dark earth at sunset" },
  { id: "veg-onion-field", place: "an onion field of silver-white bulbs and tall round seed heads swaying like lanterns in evening light" },
  { id: "veg-leek-terrace", place: "terraced leek fields of tall blue-green stalks stepping down a misty hillside at sunrise" },
  { id: "veg-vegetable-market", place: "a lively vegetable market stall piled high with colorful fresh vegetables under striped awnings at dawn" },
  { id: "animal-elephant-river", place: "a riverbank at golden hour where a herd of elephants bathes and sprays water, egrets circling above" },
  { id: "animal-lion-rock", place: "a great sun-warmed rock on the savanna where a pride of lions rests, cubs playing in the tall grass" },
  { id: "animal-zebra-plains", place: "endless golden plains where herds of zebras graze and gallop under a wide blue sky" },
  { id: "animal-giraffe-grove", place: "an acacia grove at dawn where giraffes browse the treetops, their long necks swaying in soft light" },
  { id: "animal-rhino-mudflat", place: "a muddy watering flat where rhinos wallow and roll, oxpecker birds perched on their backs" },
  { id: "animal-hippo-pool", place: "a reed-lined pool at dusk where hippos surface among lily pads, dragonflies skimming the water" },
  { id: "animal-cheetah-chase", place: "open grassland where a cheetah sprints at full stretch, dust rising behind its paws" },
  { id: "animal-hyena-moon", place: "a moonlit steppe where hyenas prowl between pale rocks under a huge full moon" },
  { id: "animal-meerkat-lookout", place: "a termite mound in the desert where meerkats stand lookout in a row under the morning sun" },
  { id: "animal-wolf-ridge", place: "a snowy mountain ridge where a wolf pack howls at the rising moon, breath steaming in the cold" },
  { id: "animal-fox-meadow", place: "an autumn meadow of red and gold grass where a red fox pounces, ears pricked and tail high" },
  { id: "animal-bear-falls", place: "a waterfall river in a pine forest where great bears stand catching leaping salmon" },
  { id: "animal-deer-clearing", place: "a misty forest clearing at dawn where deer graze among ferns and shafts of pale light" },
  { id: "animal-boar-oaks", place: "an oak grove carpeted with acorns where wild boars root in the leaf litter at dusk" },
  { id: "animal-rabbit-clover", place: "a clover meadow at sunrise full of rabbits, dew sparkling on every leaf" },
  { id: "animal-squirrel-canopy", place: "the canopy of a great oak where squirrels leap between branches laden with acorns" },
  { id: "animal-raccoon-creek", place: "a clear forest creek where raccoons wash their food in the shallows under maple shade" },
  { id: "animal-beaver-dam", place: "a forest stream with a beaver dam and lodge, gnawed logs and calm mirrored water" },
  { id: "animal-otter-bank", place: "a muddy riverbank slide where otters play and tumble into sparkling water" },
  { id: "animal-hedgehog-garden", place: "a moonlit cottage garden where a hedgehog snuffles among pumpkins and fallen leaves" },
  { id: "animal-bat-dusk", place: "the mouth of a great cave at dusk, a river of bats streaming out into a violet sky" },
  { id: "animal-monkey-onsen", place: "a snowy open-air hot spring where snow monkeys soak up to their necks, steam curling around them" },
  { id: "animal-panda-grove", place: "a misty bamboo grove where a giant panda sits munching bamboo shoots in soft green light" },
  { id: "animal-koala-branch", place: "eucalyptus branches under a bright sky where a koala sleeps curled around a forked limb" },
  { id: "animal-kangaroo-outback", place: "red outback plains at sunset where kangaroos bound past spinifex grass and a lone gum tree" },
  { id: "animal-platypus-creek", place: "a shady Australian creek where a platypus dives among smooth stones and tree ferns" },
  { id: "animal-penguin-shore", place: "an Antarctic shore crowded with a penguin colony, icebergs shining in a pale blue sea" },
  { id: "animal-polarbear-floe", place: "drifting ice floes under a green aurora where a polar bear crosses the frozen sea" },
  { id: "animal-seal-rocks", place: "sunlit coastal rocks where seals bask and splash in foaming turquoise surf" },
  { id: "animal-walrus-ice", place: "an ice beach where walruses haul out in a great tusked herd under a low arctic sun" },
  { id: "animal-whale-breach", place: "open ocean at sunset where a humpback whale breaches, water cascading from its fins" },
  { id: "animal-dolphin-lagoon", place: "a turquoise lagoon where dolphins leap in arcs over sparkling waves" },
  { id: "animal-turtle-reef", place: "a coral reef in clear sunlit water where a sea turtle glides over gardens of coral" },
  { id: "animal-crab-march", place: "a tropical beach where thousands of red crabs march from the jungle to the sea at dawn" },
  { id: "animal-frog-pond", place: "a rain-fresh pond of lily pads where frogs sing under a rainbow after a shower" },
  { id: "animal-crocodile-bank", place: "a wide jungle riverbank where crocodiles bask with open jaws, herons standing nearby" },
  { id: "animal-flamingo-lake", place: "a pink salt lake where flocks of flamingos wade and feed under a rose-colored sky" },
  { id: "animal-crane-marsh", place: "a snowy marsh where red-crowned cranes dance in pairs, wings spread against the pale sun" },
  { id: "animal-owl-barn", place: "an old barn at twilight where a barn owl perches on a beam above golden hay" },
  { id: "animal-eagle-canyon", place: "a deep canyon at midday where eagles soar on thermals between red rock walls" },
  { id: "animal-peacock-garden", place: "a palace garden where a peacock displays its jeweled tail among peonies and marble paths" },
  { id: "animal-puffin-cliffs", place: "grass-topped sea cliffs where puffins nest in burrows above crashing waves" },
  { id: "animal-llama-plateau", place: "a high Andean plateau where llamas graze among golden grasses and ancient stone ruins" },
  { id: "animal-horse-steppe", place: "a vast green steppe where wild horses gallop in a thundering herd under racing clouds" },
  { id: "animal-goat-cliffs", place: "sheer alpine cliffs where mountain goats pick their way along impossible ledges" },
  { id: "animal-sheep-highland", place: "misty highland pastures where sheep graze between dry-stone walls and heather" },
  { id: "animal-cat-alley", place: "a sunlit Mediterranean alley of white walls and flower pots where cats lounge on warm steps" },
  { id: "animal-dog-meadow", place: "a wildflower meadow where dogs race and tumble through the grass under a summer sky" },
  { id: "animal-capybara-onsen", place: "a wooden open-air bath dotted with floating yuzu where capybaras soak in blissful rows" },
  { id: "animal-sloth-canopy", place: "a rainforest canopy where a sloth hangs from a liana, orchids blooming and toucans watching" },
] as const;

// The twenty vegetable-themed places above. Vegetable-named cards
// (トマト, ニンジン, キャベツ…) always draw their illustration's
// place from this pool, the same way sushi names always get a sushi
// design; plant-shaped and wind/forest cards can also land here
// through their affinity lists below.
export const VEGETABLE_PATTERN_IDS = [
  "veg-tomato-greenhouse", "veg-carrot-patch", "veg-cabbage-field",
  "veg-corn-maze", "veg-potato-hill", "veg-eggplant-garden",
  "veg-cucumber-trellis", "veg-pepper-field", "veg-broccoli-forest",
  "veg-daikon-field", "veg-sweet-potato-vines", "veg-giant-pumpkin",
  "veg-lettuce-rows", "veg-pea-arch", "veg-bean-teepee",
  "veg-squash-blossom", "veg-beet-garden", "veg-onion-field",
  "veg-leek-terrace", "veg-vegetable-market",
] as const;

export const VEGETABLE_NAME_KEYS = [
  "トマト", "ニンジン", "にんじん", "人参", "キャベツ", "タマネギ", "玉ねぎ", "玉葱",
  "ジャガイモ", "じゃがいも", "馬鈴薯", "ナス", "なす", "茄子",
  "キュウリ", "きゅうり", "胡瓜", "ピーマン", "パプリカ", "トウガラシ", "唐辛子",
  "トウモロコシ", "とうもろこし", "コーン", "ブロッコリー", "カリフラワー",
  "ダイコン", "大根", "サツマイモ", "さつまいも", "サトイモ", "里芋",
  "カボチャ", "かぼちゃ", "南瓜", "レタス", "ホウレンソウ", "ほうれん草",
  "エダマメ", "枝豆", "ソラマメ", "空豆", "インゲン", "サヤエンドウ",
  "ネギ", "ねぎ", "長ネギ", "ニラ", "ゴボウ", "ごぼう", "レンコン", "蓮根",
  "ショウガ", "生姜", "ニンニク", "にんにく", "ミョウガ", "シソ", "大葉",
  "オクラ", "ゴーヤ", "モロヘイヤ", "チンゲンサイ", "白菜", "ハクサイ",
  "コマツナ", "小松菜", "ミズナ", "水菜", "セロリ", "アスパラ",
  "ズッキーニ", "ビーツ", "ラディッシュ", "カブ", "かぶ", "蕪",
  "ヤサイ", "野菜", "やさい", "ベジタブル", "ベジ",
];

export function isVegetableName(name: string): boolean {
  return VEGETABLE_NAME_KEYS.some((k) => name.includes(k));
}

// The fifty animal-themed places above. Animal-named cards
// (イヌ, ネコ, クマ, ペンギン…) always draw their illustration's
// place from this pool, the same way vegetable names always get
// a vegetable place; beast-, bird- and cat-shaped cards can also
// land here through their affinity lists below.
export const ANIMAL_PATTERN_IDS = [
  "animal-elephant-river", "animal-lion-rock", "animal-zebra-plains",
  "animal-giraffe-grove", "animal-rhino-mudflat", "animal-hippo-pool",
  "animal-cheetah-chase", "animal-hyena-moon", "animal-meerkat-lookout",
  "animal-wolf-ridge", "animal-fox-meadow", "animal-bear-falls",
  "animal-deer-clearing", "animal-boar-oaks", "animal-rabbit-clover",
  "animal-squirrel-canopy", "animal-raccoon-creek", "animal-beaver-dam",
  "animal-otter-bank", "animal-hedgehog-garden", "animal-bat-dusk",
  "animal-monkey-onsen", "animal-panda-grove", "animal-koala-branch",
  "animal-kangaroo-outback", "animal-platypus-creek", "animal-penguin-shore",
  "animal-polarbear-floe", "animal-seal-rocks", "animal-walrus-ice",
  "animal-whale-breach", "animal-dolphin-lagoon", "animal-turtle-reef",
  "animal-crab-march", "animal-frog-pond", "animal-crocodile-bank",
  "animal-flamingo-lake", "animal-crane-marsh", "animal-owl-barn",
  "animal-eagle-canyon", "animal-peacock-garden", "animal-puffin-cliffs",
  "animal-llama-plateau", "animal-horse-steppe", "animal-goat-cliffs",
  "animal-sheep-highland", "animal-cat-alley", "animal-dog-meadow",
  "animal-capybara-onsen", "animal-sloth-canopy",
] as const;

export const ANIMAL_NAME_KEYS = [
  "イヌ", "犬", "いぬ", "ネコ", "猫", "ねこ", "ウサギ", "兎", "うさぎ",
  "クマ", "熊", "くま", "キツネ", "狐", "きつね", "タヌキ", "狸", "たぬき",
  "ウマ", "馬", "うま", "ウシ", "牛", "うし", "ブタ", "豚", "ぶた",
  "ヒツジ", "羊", "ひつじ", "ヤギ", "山羊", "やぎ", "シカ", "鹿", "しか",
  "イノシシ", "猪", "サル", "猿", "さる", "ゾウ", "象", "ぞう",
  "ライオン", "キリン", "麒麟", "シマウマ", "カバ", "河馬", "サイ", "犀",
  "チーター", "ヒョウ", "豹", "ひょう", "トラ", "虎", "とら",
  "オオカミ", "狼", "ペンギン", "カンガルー", "コアラ", "パンダ",
  "カモノハシ", "ラッコ", "カワウソ", "ビーバー", "リス", "栗鼠",
  "ハリネズミ", "コウモリ", "蝙蝠", "フクロウ", "梟", "ワシ", "鷲",
  "タカ", "鷹", "たか", "ツル", "鶴", "つる", "フラミンゴ",
  "クジラ", "鯨", "くじら", "イルカ", "海豚", "サメ", "鮫", "さめ",
  "カメ", "亀", "かめ", "カエル", "蛙", "かえる", "ワニ", "鰐", "わに",
  "トカゲ", "蜥蜴", "カニ", "蟹", "かに", "アザラシ", "セイウチ",
  "シロクマ", "白熊", "ホッキョクグマ", "ミーアキャット", "ハイエナ",
  "ナマケモノ", "カピバラ", "ラマ", "リャマ", "クジャク", "孔雀",
  "パフィン", "モグラ", "土竜", "フェレット", "ハムスター", "モルモット",
  "アルパカ", "シマリス", "エゾシカ", "カモシカ", "バイソン", "バッファロー",
  "動物", "どうぶつ", "アニマル", "獣", "けもの", "ケモノ",
];

export function isAnimalName(name: string): boolean {
  return ANIMAL_NAME_KEYS.some((k) => name.includes(k));
}

export const ART_PATTERN_AFFINITY: Record<string, readonly string[]> = {
  fire: ["volcano-cave", "desert-ruins", "magma-forge", "battlefield-dawn", "solar-eclipse", "volcanic-island", "desert-caravan", "starlight-desert"],
  flame: ["volcano-cave", "desert-ruins", "magma-forge", "battlefield-dawn", "solar-eclipse", "volcanic-island", "desert-caravan", "starlight-desert"],
  water: ["deep-sea", "lighthouse-coast", "rainbow-falls", "coral-palace", "mirror-lake", "hot-spring", "kelp-forest", "lotus-pond", "iceberg-lagoon", "floating-market", "canal-town", "sunken-ship", "mangrove-delta", "animal-whale-breach", "animal-dolphin-lagoon", "animal-turtle-reef", "animal-seal-rocks", "animal-hippo-pool", "animal-otter-bank"],
  wind: ["sky-islands", "snow-peak", "windmill-hill", "cloud-sea-port", "sunflower-field", "sky-lighthouse", "sky-whale", "sky-temple", "aurora-steppe", "tea-fields", "veg-carrot-patch", "veg-cabbage-field", "veg-corn-maze", "veg-lettuce-rows", "veg-leek-terrace"],
  forest: ["forest-temple", "sakura-shrine", "bamboo-grove", "autumn-valley", "fairy-ring", "mushroom-village", "world-tree", "moss-garden", "wisteria-tunnel", "glass-greenhouse", ...VEGETABLE_PATTERN_IDS],
  thunder: ["neon-city", "starfield-plain", "thunderstorm-plain", "cyber-shrine", "meteor-shore", "thunder-shrine", "meteor-crater", "stormy-cliffs"],
  light: ["sakura-shrine", "sky-islands", "sunflower-field", "starlit-observatory", "mirror-lake", "lavender-hill", "lantern-festival", "moon-garden", "rainbow-bridge", "sky-temple", "wisteria-tunnel"],
  dark: ["starfield-plain", "castle-library", "moonlit-cemetery", "solar-eclipse", "misty-swamp", "starlit-observatory", "glowworm-cave", "haunted-school", "haunted-theater", "lunar-surface", "starlight-desert"],
  horror: ["castle-library", "moonlit-cemetery", "haunted-mansion", "misty-swamp", "starfield-plain", "haunted-school", "haunted-theater", "glowworm-cave", "moon-garden"],
  creepy: ["haunted-mansion", "moonlit-cemetery", "misty-swamp", "forest-temple", "castle-library", "haunted-theater", "haunted-school", "mushroom-village", "misty-gorge"],
  lovely: ["rainbow-falls", "sakura-shrine", "candy-land", "lavender-hill", "sunflower-field", "fairy-ring", "lotus-pond", "wisteria-tunnel", "hydrangea-temple", "gingerbread-village", "moon-garden", "lantern-festival"],
  metal: ["neon-city", "castle-library", "clockwork-city", "space-station", "magma-forge", "cyber-shrine", "mars-colony", "lunar-surface", "clock-tower-square", "aquarium-tunnel"],
  brave: ["snow-peak", "sky-islands", "dojo-courtyard", "ancient-arena", "cloud-sea-port", "battlefield-dawn", "samurai-castle", "sky-temple", "dragon-bridge", "savanna-tree", "western-town"],
  battle: ["desert-ruins", "volcano-cave", "ancient-arena", "battlefield-dawn", "dojo-courtyard", "western-town", "samurai-castle", "stormy-cliffs", "emerald-canyon"],
  dragon: ["snow-peak", "volcano-cave", "dragon-nest", "crystal-cavern", "sky-islands", "dragon-bridge", "world-tree", "emerald-canyon", "meteor-crater", "dragon-hoard", "dragon-graveyard", "dragon-shrine-gate", "wyvern-cliffs", "dragon-egg-hollow", "ryugu-palace", "dragon-gate-falls", "ice-dragon-lair", "storm-dragon-spire", "dragonback-ridge", "dragon-pearl-pond", "dragon-skyport", "obsidian-dragon-keep", "dragon-fossil-canyon", "dragon-cloud-sea", "dragon-scale-forest", "dragon-throne-ruins", "dragon-lava-nest", "dragon-aurora-fjord", "dragon-bell-tower"],
  faker: ["neon-city", "castle-library", "paper-theater", "cyber-shrine", "mirror-lake", "night-circus", "haunted-theater", "glass-greenhouse"],
  normal: ["farm-village", "harbor-market", "train-crossing", "rooftop-garden", "toy-room", "sunflower-field", "rice-terraces", "tea-fields", "floating-market", "canal-town", "wind-chime-street", "pumpkin-patch", "veg-vegetable-market", "veg-carrot-patch", "veg-lettuce-rows"],
  sushi_nigiri: ["sushi-restaurant", "harbor-market", "floating-market"],
  sushi_maki: ["sushi-restaurant", "harbor-market", "floating-market"],
  shrimp: ["sushi-restaurant", "harbor-market", "floating-market"],
  robot: ["space-station", "clockwork-city", "neon-city", "mars-colony", "lunar-surface"],
  ghost: ["haunted-mansion", "moonlit-cemetery", "castle-library", "haunted-school", "haunted-theater", "moon-garden"],
  fish: ["deep-sea", "coral-palace", "lighthouse-coast", "kelp-forest", "aquarium-tunnel", "sunken-ship"],
  octopus: ["deep-sea", "coral-palace", "pirate-cove", "kelp-forest", "aquarium-tunnel"],
  plant: ["forest-temple", "bamboo-grove", "sunflower-field", "fairy-ring", "mushroom-village", "glass-greenhouse", "lotus-pond", "rice-terraces", ...VEGETABLE_PATTERN_IDS],
  golem: ["crystal-cavern", "ancient-arena", "desert-ruins", "frozen-temple", "emerald-canyon", "stormy-cliffs", "world-tree"],
  beast: ["savanna-tree", "forest-temple", "aurora-steppe", "animal-elephant-river", "animal-lion-rock", "animal-zebra-plains", "animal-giraffe-grove", "animal-wolf-ridge", "animal-fox-meadow", "animal-bear-falls", "animal-deer-clearing", "animal-boar-oaks", "animal-horse-steppe", "animal-goat-cliffs", "animal-panda-grove", "animal-monkey-onsen"],
  bird: ["sky-islands", "lighthouse-coast", "animal-flamingo-lake", "animal-crane-marsh", "animal-owl-barn", "animal-eagle-canyon", "animal-peacock-garden", "animal-puffin-cliffs", "animal-penguin-shore", "animal-bat-dusk"],
  cat: ["rooftop-garden", "wind-chime-street", "animal-cat-alley", "animal-lion-rock", "animal-cheetah-chase", "animal-hyena-moon"],
};

export const ART_FORM_WORDS: Record<string, string> = {
  humanoid: "a humanoid character",
  slime: "a slime creature",
  dragon: "a dragon",
  beast: "a four-legged beast",
  bird: "a bird creature",
  serpent: "a great serpent",
  golem: "a stone golem",
  ghost: "a ghost",
  fish: "a fish creature",
  octopus: "an octopus creature",
  plant: "a plant creature",
  robot: "a robot",
  cat: "a cat creature",
  sushi_nigiri: "a nigiri-sushi character",
  sushi_maki: "a maki-sushi-roll character",
  shrimp: "a shrimp-sushi character",
};

// Builds the image-generation prompt for a card's illustration from the
// design that was itself derived from the name (epithet, element, body
// form and palette), so the picture grows out of the name's meaning.
export function artPromptForCard(card: {
  name: string;
  epithet: string;
  elementId: string;
  appearance: Appearance;
}): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < card.name.length; i++) {
    h ^= card.name.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  // A vegetable name always gets a vegetable place, whatever its
  // element or shape — the vegetable counterpart of the sushi rule.
  const vegetablePool = isVegetableName(card.name)
    ? ART_SCENE_PATTERNS.filter((p) =>
        (VEGETABLE_PATTERN_IDS as readonly string[]).includes(p.id),
      )
    : null;
  // An animal name likewise always gets an animal place (unless
  // the vegetable rule above already claimed it).
  const animalPool = !vegetablePool && isAnimalName(card.name)
    ? ART_SCENE_PATTERNS.filter((p) =>
        (ANIMAL_PATTERN_IDS as readonly string[]).includes(p.id),
      )
    : null;
  const affinity = ART_PATTERN_AFFINITY[card.elementId] ?? ART_PATTERN_AFFINITY[card.appearance.form ?? ""];
  const pool = vegetablePool && vegetablePool.length > 0
    ? vegetablePool
    : animalPool && animalPool.length > 0
      ? animalPool
      : affinity && affinity.length > 0
      ? ART_SCENE_PATTERNS.filter((p) => affinity.includes(p.id))
      : ART_SCENE_PATTERNS;
  const pattern = pool[Math.abs(h) % pool.length] ?? ART_SCENE_PATTERNS[0];
  const a = card.appearance;
  const form = ART_FORM_WORDS[a.form ?? "humanoid"] ?? "a humanoid character";
  // nda-monster-art-style-v1: monster forms (never humanoids) follow the
  // reference evolution-sprite direction: readable creature silhouette,
  // bold dark pixel outline, chunky clusters, two-to-three-tone cel
  // shading and one oversized elemental feature (fin, tail, crest, wing).
  const monsterStyle = (a.form ?? "humanoid") === "humanoid" ? "" :
    "Monster design direction: a true non-human creature, never a person in costume and never an anime human; compact readable silhouette like an evolution-stage monster sprite, bold dark pixel outline, chunky pixel clusters instead of smooth gradients, limited palette with two-to-three-tone cel shading and small bright highlights, simple expressive creature face, and one oversized signature elemental feature such as a sweeping fin, crescent tail, crest, wing, horn or shell that makes the species readable at a glance; dynamic creature pose suited to its body plan.";
  return [
    "Ultra-detailed 16-bit retro JRPG pixel art with a very high dot density, visible square pixels, limited color palette, fine dithering shading, crisp dot art like a classic monster-collecting RPG illustration, not photorealistic, not a photograph, not painterly, not 3D render, not smooth vector art.",
    `The character is ${form}${a.gender ? `, clearly ${a.gender === "female" ? "female" : "male"} in appearance` : ""}, the one and only being summoned by the Japanese name "${card.name.replace(/（覚醒）$/, "")}" (title: ${card.epithet.replace(/^覚醒・/, "")}).`, // nda-first-gender-v1
    // nda-awaken-consistency-v1: 覚醒・変身後は元カードの同一個体の強化形態。
    ...((a.species === "generic-awakened" || /（覚醒）$/.test(card.name)) ? [`AWAKENED FORM of that exact same character "${card.name.replace(/（覚醒）$/, "")}": the same individual in a powered-up form, NOT a new or different character. Keep the exact same gender, age impression, species and body plan, face, hairstyle and hair color, eye color, skin or body color, outfit design and its colors, weapon and headgear, and the signature motif expressing the meaning of that name. Never change the gender, never become a different person or creature, no unrelated motifs. Only a stronger aura, glowing patterns on the same outfit, evolved trim and dramatic elemental effects may change. Correct anatomy, natural hands and face, no extra or distorted limbs.`] : []),
    "Read the meaning, sound and mood of that name and let the character's design express it.",
    // nda-orica-custom-art-v1: プレイヤーの指示は見た目だけ。仕様・名前・二つ名は変えない。
    ...(a.customArtInstruction ? [`Player illustration direction (visual appearance only; do not change the character's name, title, abilities, stats, or add any text): ${a.customArtInstruction}`] : []),
    monsterStyle,
    `The character stands in ${pattern.place}, a place that fits the character, and the background fills the entire picture edge to edge.`,
    `Body and costume colors: main ${a.primary}, secondary ${a.secondary}, accent ${a.accent}, hair or mane ${a.hair}, skin or body highlight ${a.skin}.`,
    "Composition: one single character, large and centered in a vertical portrait scene, whole body visible, the entire head and face fully inside the picture with clear margin above the head, face clearly visible and looking toward the viewer, nothing cropped by any edge.",
    "Draw exactly one character, appearing once only: no mirrored copies, no tiled or repeated patterns, no stacked panels, no split screens, and no reflection of the character above or below.",
    "One single full-bleed vertical scene, fully opaque, vibrant colors, no text, no letters, no numbers, no logos, no watermark, no border, no frame, no empty margins.",
  ].join(" ");
}

export interface GeneratedCard {
  name: string;
  epithet: string;
  classId: string;
  elementId: string;
  rarity: Rarity;
  hp: number;
  atk: number;
  intel: number;
  def: number;
  spd: number;
  skill1Name: string;
  skill1Power: number;
  skill1Desc: string | null;
  skill1Element: string;
  skill2Name: string;
  skill2Power: number;
  skill2Desc: string | null;
  skill2Element: string;
  abilityName: string | null;
  abilityDesc: string | null;
  subElementId: string | null;
  appearance: Appearance;
  scene: CardScene;
}

export function hashName(name: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < name.length; i++) {
    h ^= name.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

// Body shapes, weighted so roughly 3 in 10 characters stay humanoid and
// the rest come out as slimes, dragons, animals and other creatures.
// Derived purely from the name hash, so the same name always has the
// same shape (and cards stored before shapes existed derive theirs the
// same way at read time instead of all staying humanoid).
export const FORM_WHEEL: BodyForm[] = [
  "humanoid", "humanoid", "humanoid",
  "slime", "dragon", "beast", "bird", "serpent", "golem", "ghost",
  "fish", "octopus", "plant", "robot", "cat", "slime", "dragon", "fish",
];

export function formForName(name: string): BodyForm {
  const sushi = sushiKindForName(name);
  if (sushi) return sushi.form;
  return FORM_WHEEL[hashName(name) % FORM_WHEEL.length] ?? "humanoid";
}

// --- Sushi designs -------------------------------------------------------
// Sushi-related names become sushi characters, with the topping, colours
// and shape matched to the kind of sushi in the name. Generic sushi
// names rotate through the kinds by hash so すし / 寿司 alone still
// varies. Colours are the topping (primary/skin), rice (secondary,
// near-white) and nori / garnish (accent).
export interface SushiKind {
  form: BodyForm;
  primary: string;
  skin: string;
  secondary: string;
  accent: string;
  hair: string;
  skill: string;
  epithet: string;
}

export const SUSHI_KINDS: { keys: string[]; kind: SushiKind }[] = [
  { keys: ["マグロ", "まぐろ", "ツナ", "とろ", "トロ"], kind: { form: "sushi_nigiri", primary: "#d92b3a", skin: "#f06a76", secondary: "#f7f3e6", accent: "#2e7d4f", hair: "#2e7d4f", skill: "マグロ斬り", epithet: "大間の" } },
  { keys: ["サーモン", "しゃけ", "シャケ", "さけ"], kind: { form: "sushi_nigiri", primary: "#f07f2e", skin: "#ffb37a", secondary: "#f7f3e6", accent: "#fff1d6", hair: "#fff1d6", skill: "サーモンスラッシュ", epithet: "炙りの" } },
  { keys: ["エビ", "えび", "海老", "シュリンプ"], kind: { form: "shrimp", primary: "#f2703a", skin: "#ffb08a", secondary: "#f7f3e6", accent: "#d92b3a", hair: "#d92b3a", skill: "エビ反りアタック", epithet: "ぷりぷりの" } },
  { keys: ["タコ", "たこ", "オクトパス"], kind: { form: "octopus", primary: "#b04a7a", skin: "#e88ab0", secondary: "#f7f3e6", accent: "#7a2a52", hair: "#7a2a52", skill: "タコ殴り", epithet: "吸盤の" } },
  { keys: ["イカ", "いか", "スルメ"], kind: { form: "sushi_nigiri", primary: "#e8e0f0", skin: "#ffffff", secondary: "#f7f3e6", accent: "#b04a7a", hair: "#b04a7a", skill: "イカソーメン斬り", epithet: "透き通る" } },
  { keys: ["タマゴ", "たまご", "玉子", "卵"], kind: { form: "sushi_nigiri", primary: "#f4c92f", skin: "#ffe680", secondary: "#f7f3e6", accent: "#33241a", hair: "#33241a", skill: "タマゴ巻き固め", epithet: "甘い" } },
  { keys: ["イクラ", "いくら", "すじこ"], kind: { form: "sushi_maki", primary: "#f4532a", skin: "#ff9a6a", secondary: "#f7f3e6", accent: "#1f2a1f", hair: "#f4532a", skill: "イクラ弾幕", epithet: "宝石の" } },
  { keys: ["ウニ", "うに"], kind: { form: "sushi_maki", primary: "#e8a12a", skin: "#f7c65a", secondary: "#f7f3e6", accent: "#1f2a1f", hair: "#e8a12a", skill: "ウニとげラッシュ", epithet: "濃厚な" } },
  { keys: ["カニ", "かに", "クラブ"], kind: { form: "sushi_nigiri", primary: "#e85a3a", skin: "#ff9a7a", secondary: "#f7f3e6", accent: "#f7f3e6", hair: "#e85a3a", skill: "カニばさみ", epithet: "茹でたての" } },
  { keys: ["アナゴ", "あなご", "ハモ"], kind: { form: "serpent", primary: "#a06a3a", skin: "#d9a86a", secondary: "#f7f3e6", accent: "#6a3a1a", hair: "#6a3a1a", skill: "アナゴのツメ", epithet: "ふっくらの" } },
  { keys: ["サバ", "さば"], kind: { form: "fish", primary: "#4a7ad0", skin: "#9ab8e8", secondary: "#e8eef7", accent: "#2a3a5a", hair: "#2a3a5a", skill: "サバ読みストライク", epithet: "〆の" } },
  { keys: ["アジ", "あじ"], kind: { form: "fish", primary: "#7ab8d9", skin: "#b8dce8", secondary: "#e8eef7", accent: "#3a6a8a", hair: "#3a6a8a", skill: "アジの開き", epithet: "光り物の" } },
  { keys: ["タイ", "たい", "鯛"], kind: { form: "fish", primary: "#e86a7a", skin: "#ffb0ba", secondary: "#f7f3e6", accent: "#c94f5e", hair: "#c94f5e", skill: "タイの尾頭付き", epithet: "めでたい" } },
  { keys: ["ブリ", "ぶり", "ハマチ"], kind: { form: "fish", primary: "#5a8ab0", skin: "#a8c8e0", secondary: "#eef3e0", accent: "#e8c93a", hair: "#e8c93a", skill: "ブリの照り焼き斬り", epithet: "出世の" } },
  { keys: ["カッパ", "かっぱ", "キュウリ", "きゅうり"], kind: { form: "sushi_maki", primary: "#2e9d5a", skin: "#7ad9a0", secondary: "#f7f3e6", accent: "#1f2a1f", hair: "#2e9d5a", skill: "カッパ巻きスピン", epithet: "さっぱりの" } },
  { keys: ["テッカ", "てっか", "鉄火"], kind: { form: "sushi_maki", primary: "#d92b3a", skin: "#f06a76", secondary: "#f7f3e6", accent: "#1f2a1f", hair: "#d92b3a", skill: "鉄火の突き", epithet: "鉄火の" } },
  { keys: ["ワサビ", "わさび"], kind: { form: "plant", primary: "#5ab04a", skin: "#9ad98a", secondary: "#e8f3e0", accent: "#2e7d32", hair: "#2e7d32", skill: "ワサビ鼻ツン", epithet: "ツンとくる" } },
];

export const SUSHI_GENERIC: SushiKind[] = SUSHI_KINDS.slice(0, 8).map((s) => s.kind);

export function sushiKindForName(rawName: string): SushiKind | null {
  const name = rawName.trim();
  for (const entry of SUSHI_KINDS) {
    if (entry.keys.some((k) => name.includes(k))) return entry.kind;
  }
  if (/すし|スシ|寿司|ずし|鮨|鮓|sushi/i.test(name)) {
    return SUSHI_GENERIC[hashName(name) % SUSHI_GENERIC.length] ?? SUSHI_GENERIC[0]!;
  }
  if (/にぎり|握り|軍艦|巻き|まき|ちらし|ネタ|シャリ/.test(name)) {
    return SUSHI_GENERIC[hashName(name) % SUSHI_GENERIC.length] ?? SUSHI_GENERIC[0]!;
  }
  return null;
}

export function isSushiName(name: string): boolean {
  return sushiKindForName(name) != null;
}

export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export interface ClassDef {
  id: string;
  hp: number;
  atk: number;
  intel: number;
  def: number;
  spd: number;
  headgear: string[];
  weapon: string;
  skills: [string, string];
}

export const CLASSES: ClassDef[] = [
  { id: "swordsman", hp: 105, atk: 24, intel: 12, def: 16, spd: 15, headgear: ["none", "circlet"], weapon: "greatsword", skills: ["旋風斬", "真空破"] },
  { id: "mage", hp: 82, atk: 30, intel: 30, def: 10, spd: 13, headgear: ["hat", "hood"], weapon: "staff", skills: ["魔弾連射", "古代呪文"] },
  { id: "knight", hp: 125, atk: 20, intel: 14, def: 24, spd: 10, headgear: ["helmet", "horned"], weapon: "sword", skills: ["盾撃破", "聖なる構え"] },
  { id: "ranger", hp: 92, atk: 26, intel: 16, def: 12, spd: 22, headgear: ["hood", "none"], weapon: "bow", skills: ["三連射", "狙撃の一矢"] },
  { id: "priest", hp: 95, atk: 18, intel: 26, def: 15, spd: 12, headgear: ["circlet", "hood"], weapon: "mace", skills: ["懲罰の光", "裁きの槌"] },
  { id: "assassin", hp: 88, atk: 28, intel: 18, def: 11, spd: 26, headgear: ["mask", "hood"], weapon: "dagger", skills: ["影縫い", "急所突き"] },
  { id: "dragoon", hp: 112, atk: 25, intel: 15, def: 18, spd: 16, headgear: ["horned", "helmet"], weapon: "spear", skills: ["跳躍突き", "竜穿槍"] },
  { id: "alchemist", hp: 90, atk: 22, intel: 28, def: 13, spd: 14, headgear: ["none", "circlet"], weapon: "flask", skills: ["爆裂瓶", "変異薬"] },
];

export const ELEMENTS = ["fire", "water", "wind", "thunder", "dark", "normal"] as const;
export type ElementId = (typeof ELEMENTS)[number];

export const ELEMENT_SKILLS: Record<ElementId, [string, string]> = {
  fire: ["火炎弾", "紅蓮爆発"],
  water: ["水流撃", "大海嘯"],
  wind: ["かまいたち", "天空烈破"],
  thunder: ["電光撃", "雷霆万鈞"],
  normal: ["渾身撃", "闘志の拳"],
  dark: ["影縫弾", "深淵の咆哮"],
};

export const ELEMENT_COLORS: Record<ElementId, string> = {
  fire: "#f4532a",
  water: "#2f9df4",
  wind: "#5ad2c8",
  thunder: "#f4c92f",
  normal: "#c8ccd8",
  dark: "#9a5cf0",
};

// Epithets are themed to the character's element so the title never
// contradicts it, plus a neutral pool shared by all elements.
export const ELEMENT_EPITHETS: Record<ElementId, string[]> = {
  fire: ["紅蓮の", "灼熱の", "炎帝の", "爆炎の"],
  water: ["蒼穹の", "深海の", "氷結の", "清流の"],
  thunder: ["雷鳴の", "電光の", "轟雷の", "稲妻の"],
  wind: ["疾風の", "旋風の", "蒼風の", "天空の"],
  normal: ["不屈の", "剛毅の", "真摯の", "無冠の"],
  dark: ["深淵の", "漆黒の", "黄昏の", "影縫の"],
};
export const NEUTRAL_EPITHETS = [
  "守護の", "放浪の", "孤高の", "無名の", "静寂の",
  "霧隠の", "断罪の", "沈黙の", "咆哮の", "微笑の", "星屑の",
];

export const SKINS = ["#f2c79b", "#e8b184", "#d99e6a", "#c98a54", "#a8e6c9", "#b8c9e8", "#e8b8d4", "#9adbe8", "#ffe3b8", "#c9f0d8", "#d8c9f0", "#f0d8a8", "#a8d8f0", "#f0b8c9"];
export const HAIRS = ["#3a2a1a", "#101018", "#c94f2a", "#e8c93a", "#e8e8f0", "#7a4fd0", "#2a9d6a", "#e86a9a", "#4a7ad0", "#8a8a9a", "#2ad9c9", "#f07f2e", "#5ad2c8", "#d92b6a", "#6abe30", "#3a2a6a"];
export const CLOTHS = ["#b03a2e", "#2e5ab0", "#2e8a5a", "#7a3ab0", "#c9862a", "#2a8a8a", "#b02a6a", "#5a5a72", "#8a2a2a", "#2a4a8a", "#3a7a2a", "#a05a2a", "#1a6a7a", "#8a2a6a", "#2a7a9d", "#6a8a2a", "#d94f2a", "#4a3ab0", "#0f766e", "#9d2a4a"];
export const EYES = ["#20242e", "#7a1f1f", "#1f4d7a", "#2a6a2a", "#6a2a8a", "#b8860b", "#0f766e", "#be123c"];

// Definition-scale HP is capped at 200 here — except LR cards
// and the fusion-born ブチニャン. This is only the pre-remap
// scale: remapHpForBalance moves every finished card into the
// current HP bands (LR 2500-3000, others 800-1100).
export const MAX_HP = 200;
// nda-abs-stat-max-255-v1 (2026-12-30 未來指示「システムとして、
// ABSステータスの最大上限を255に」): ABS=こうげき・ぼうぎょ・
// すばやさの絶対値ステータス。HPは対象外（既存上限のまま）。
// どの経路（定義・Lv・ドーピング・EX・変身・段階上昇・場効果）
// でも実効値が255を超えないようシステム側でクランプする。
export const ABS_STAT_MAX = 255;
export function clampAbsStat(v: number): number {
  if (!Number.isFinite(v)) return 1;
  return Math.max(1, Math.min(ABS_STAT_MAX, Math.round(v)));
}

export function clampHp(hp: number, rarity?: string, species?: string): number {
  if (rarity === "lr" || species === "buchinyan") return hp;
  return Math.min(hp, MAX_HP);
}

// ---- HP bands (renewed again 2026-12-10 at the player's request) -----
// Every card's HP now lives in one of two bands: LR (the "legend"
// rarity) and LR cards sit at 2500-3000; every other rarity
// (normal / rare / super / ultra / sp) sits at 800-1100. This
// supersedes the previous 1200-1650 / 400-600 bands; the
// per-character final-HP pins from that era are scaled into the
// new bands proportionally (see remapHpForBalance).
export function hpBandForRarity(rarity?: string): { min: number; max: number } {
  // nda-lr-one-slot-hp1300-v1 (2026-12-22): LR HP上限1300。
  // 差はHPでなくわざ威力・効果で付ける。URもLRを超えない。
  if (rarity === "lr") return { min: 1100, max: 1300 };
  if (rarity === "legend") return { min: 1050, max: 1250 };
  return { min: 800, max: 1100 };
}

// Maps a definition-scale HP (the historical values the card
// definitions in this file carry, roughly 80-400, plus the old
// per-character pins up to 820) into the card's rarity band,
// monotonically, so the old ordering is preserved.
export function remapRawHp(rawHp: number, rarity?: string): number {
  const band = hpBandForRarity(rarity);
  const next =
    band.min >= 1050
      ? Math.round(band.min + (rawHp - 100) * 0.625)
      : Math.round(800 + (rawHp - 80) * 0.9375);
  return Math.min(band.max, Math.max(band.min, next));
}

// Scales an HP pinned under the previous bands (LR
// 1200-1650, others 400-600) into the current band at the
// same relative position, so player-specified HPs keep their
// ordering and rough strength.
export function scalePinnedHp(pin: number, rarity?: string): number {
  const band = hpBandForRarity(rarity);
  const t =
    band.min >= 1050 ? (pin - 1200) / 450 : (pin - 400) / 200;
  const clamped = Math.min(1, Math.max(0, t));
  return Math.round(band.min + clamped * (band.max - band.min));
}

// Maps an HP value stored under an earlier band into the
// current bands. A value already inside its current band is
// kept as-is; older values scale by their position between
// the historical anchors (others: 200→800, 600→1100; LR:
// 1200→2500, 1650→3000).
export function remapStoredHp(storedHp: number, rarity?: string): number {
  const band = hpBandForRarity(rarity);
  if (storedHp >= band.min && storedHp <= band.max) return storedHp;
  const next =
    band.min >= 1050
      ? Math.round(band.min + (storedHp - 1200) * ((band.max - band.min) / 450))
      : Math.round(800 + (storedHp - 200) * 0.75);
  return Math.min(band.max, Math.max(band.min, next));
}

// Original (name-generated) cards: rarity must not triple HP
// (Gogashare feedback 2026-12-21: HP 2559 vs 865 made name-hunting
// into stat-hunting). Originals live in one narrow 800-1300 band;
// rarity difference shows in skill power/effects instead. Fixed
// SP/LR cards keep their specified HP bands above.
export function originalHpBand(rarity?: string): { min: number; max: number } {
  switch (rarity) {
    case "legend": case "lr": return { min: 1100, max: 1300 };
    case "ultra": return { min: 1000, max: 1200 };
    case "sr": return { min: 900, max: 1050 };
    case "rare": return { min: 850, max: 1000 };
    default: return { min: 800, max: 950 };
  }
}
export function remapOriginalRawHp(rawHp: number, rarity?: string): number {
  const band = originalHpBand(rarity);
  const t = Math.min(1, Math.max(0, (rawHp - 80) / 120));
  return Math.round(band.min + t * (band.max - band.min));
}
export function remapOriginalStoredHp(storedHp: number, rarity?: string): number {
  const band = originalHpBand(rarity);
  if (storedHp >= band.min && storedHp <= band.max) return storedHp;
  const t = storedHp >= 2000
    ? (storedHp - 2500) / 500
    : storedHp > 1300 ? 1
    : (storedHp - 800) / 300;
  const c = Math.min(1, Math.max(0, t));
  return Math.round(band.min + c * (band.max - band.min));
}

export const RARITY_MULT: Record<Rarity, number> = {
  normal: 1.0,
  rare: 1.15,
  sr: 1.25,
  ultra: 1.6,
  legend: 2.0,
  lr: 2.6, // nda-lr-one-slot-hp1300-v1: わざ威力で差
};

// LR rolls at 2%
// for original cards (player spec 2026-12-18).
export type RolledRarity = Rarity;

export function rollRarity(r: number): RolledRarity {
  // オリジナル排出率 (player spec 2026-12-18):
  // LR2% UR8% SSR20% SR20% R30% N20%。
  if (r < 0.02) return "lr";
  if (r < 0.1) return "legend";
  if (r < 0.3) return "ultra";
  if (r < 0.5) return "sr";
  if (r < 0.8) return "rare";
  return "normal";
}

export const RARITY_MULT_MAP: Record<Rarity, number> = RARITY_MULT;
export const GACHA_RARITY_RATES: { rarity: Rarity; rate: number }[] = [
  { rarity: "normal", rate: 20 },
  { rarity: "rare", rate: 30 },
  { rarity: "sr", rate: 20 },
  { rarity: "ultra", rate: 20 },
  { rarity: "legend", rate: 8 },
  { rarity: "lr", rate: 2 },
];

export function rollGachaRarity(r: number): RolledRarity {
  return rollRarity(r);
}

// SPカード (classId "item") rarity (player spec 2026-12-30,
// nda-sp-rarity-lr-v1): SP cards span the full N..LR range,
// but the high tiers are extremely rare. At an average name
// strength (score 440, the same scale as the server strength
// score) the rates are LR 0.05% / UR 0.25% / SSR 1% / SR 5% /
// R 30% / N 63.7%. A stronger name (higher stats / skill power
// behind the name, e.g. a fixed strong character's name)
// multiplies the high-tier odds (up to ~14x for the strongest
// names, so LR stays at most ~0.7%), and a weaker name lowers
// them. The roll is seeded by the name, so the same SP name
// always carries the same rarity for everyone.
export type SpRarityInput = {
  name: string; hp: number; atk: number; spd: number;
  skill1Power: number; skill2Power: number;
  abilityDesc?: string | null;
};
export function spStrengthScore(c: SpRarityInput): number {
  const hi = Math.max(c.skill1Power, c.skill2Power);
  const lo = Math.min(c.skill1Power, c.skill2Power);
  let ability = c.abilityDesc ? 10 : 0;
  if (c.abilityDesc && /蘇生|復活|無効/.test(c.abilityDesc)) ability += 16;
  return c.hp / 10 + Math.min(c.atk, 48) * 4 + Math.min(c.spd, 64) * 2 + hi * 0.55 + lo * 0.3 + ability;
}
export function spRarityForCard(c: SpRarityInput): Rarity {
  const score = spStrengthScore(c);
  const t = Math.max(-1, Math.min(1.2, (score - 440) / 270));
  const boost = Math.exp(t * 2.2);
  const roll = mulberry32(hashName(`${c.name}::sp-rarity-v1`))();
  const pLr = 0.0005 * boost;
  const pUr = pLr + 0.0025 * boost;
  const pSsr = pUr + 0.01 * boost;
  const pSr = pSsr + 0.05 * Math.sqrt(boost);
  const pR = pSr + 0.3 * Math.pow(boost, 0.12);
  if (roll < pLr) return "lr";
  if (roll < pUr) return "legend";
  if (roll < pSsr) return "ultra";
  if (roll < pSr) return "sr";
  if (roll < pR) return "rare";
  return "normal";
}

// Forces a generated card to the given rarity (blank-card effect):
// stats and skill powers scale by the rarity-multiplier ratio so a
// legend blank really produces a legend-strength card.
export function applyForcedRarity(gen: GeneratedCard, forced: Rarity): GeneratedCard {
  if (gen.rarity === forced) return gen;
  const ratio = (RARITY_MULT[forced] ?? 1) / (RARITY_MULT[gen.rarity] ?? 1);
  const scale = (v: number) => Math.max(1, Math.round(v * ratio));
  const appearance = { ...gen.appearance };
  if (forced === "legend") {
    if (appearance.back === "none") appearance.back = "wings";
    if (appearance.headgear === "none") appearance.headgear = "crown";
  } else if (forced === "ultra" && appearance.back === "none") {
    appearance.back = "cape";
  }
  return {
    ...gen,
    rarity: forced,
    hp: gen.appearance.species ? (() => { const b = hpBandForRarity(forced); return Math.min(b.max, Math.max(b.min, scale(gen.hp))); })() : remapOriginalStoredHp(gen.hp, forced),
    // こうげき is capped at 40 for every card, however it is made.
    atk: Math.min(40, scale(gen.atk)),
    intel: scale(gen.intel),
    def: scale(gen.def),
    spd: Math.max(1, Math.round(gen.spd * (1 + (ratio - 1) * 0.5))),
    // Max skill power is 300 for everyone except サイタマ.
    skill1Power: gen.skill1Power ? Math.min(300, scale(gen.skill1Power)) : gen.skill1Power,
    skill2Power: gen.skill2Power ? Math.min(300, scale(gen.skill2Power)) : gen.skill2Power,
    appearance,
  };
}

export function pick<T>(rng: () => number, arr: readonly T[]): T {
  const v = arr[Math.floor(rng() * arr.length)];
  return v === undefined ? (arr[0] as T) : v;
}

// 固定カードの共通ビルダー（旧 generate.ts のらんま1/2節から移設）。
export type ExtraCfg = {
  epithet: string; classId: string; elementId: string; subElementId: string | null;
  hp: number; atk: number; spd: number; form: BodyForm; species: string;
  skin: string; hair: string; primary: string; secondary: string; accent: string;
  s1: [string, number, string]; s2: [string, number, string];
  d1?: string; d2?: string;
  ab?: [string, string];
};
// ぼうぎょ (2026-12-17): derived deterministically from the
// card's own stats / class / elements / name — identical
// formula to the client's defenseOf (client/src/game.ts), so
// stored, fixed, transform and online cards all agree.
// Reference ぼうぎょ 30; damage taken scales by
// 60 / (30 + effective ぼうぎょ) in battle.
function defenseForCardRaw(c: {
  name: string; hp: number; atk: number; spd: number;
  classId?: string; elementId?: string; subElementId?: string | null;
  species?: string; epithet?: string; abilityName?: string | null; skill1Name?: string;
}): number {
  const classBonus: Record<string, number> = {
    knight: 8, golem: 8, fighter: 5, dragoon: 5, robot: 5,
    swordsman: 3, monster: 3, hero: 2, priest: 1, trainer: 0,
    ranger: -2, alchemist: -2, mage: -3, assassin: -4,
  };
  const elemBonus: Record<string, number> = {
    metal: 4, earth: 3, dragon: 2, ice: 1, lovely: -1, wind: -2,
  };
  const opmDef = ({"ブラスト": 40, "童帝": 37, "メタルナイト": 40, "ゾンビマン": 40, "駆動騎士": 40, "豚神": 37, "超合金クロビカリ": 40, "番犬マン": 37, "閃光のフラッシュ": 40, "タンクトップマスター": 37, "金属バット": 37, "ぷりぷりプリズナー": 37, "イケメン仮面アマイマスク": 40, "イアイアン": 37, "オカマイタチ": 37, "ブシドリル": 37, "重戦車フンドシ": 34, "ブルーファイア": 34, "テジナーマン": 34, "デスガトリング": 34, "タンクトップベジタリアン": 34, "スティンガー": 34, "ツインテール": 34, "バタフライDX": 34, "雷光ゲンジ": 34, "イナズマックス": 34, "一発屋": 34, "グリーン（ワンパンマン）": 34, "三日月フトマユゲ": 34, "黄金ボール": 34, "スマイルマン": 34, "バネヒゲ": 34, "ナルシストイック": 34, "桃テリー": 34, "フォルテ（ワンパンマン）": 34, "シャドーリング": 34, "エアー": 34, "鎖ガマ": 34, "蛇咬拳のスネック": 34, "ヘヴィコング": 34, "マツゲ": 34, "山猿": 34, "ワイルドホーン": 34, "メガネ": 34, "ダブルホール": 34, "引きこもり侍": 31, "ガンガン": 31, "ジェットナイスガイ・改": 31, "ニードルスター": 31, "主将ミズキ": 31, "三節棍のリリー": 31, "骨": 31, "タンクトップブラックホール": 31, "マッシュルーム": 31, "シューター": 31, "パイナップル": 31, "怪縛のシェル": 31, "タンクトップタイガー": 31, "十字キー": 31, "喪服サスペンダー": 31, "フードバトラーフトシ": 31, "電池マン": 31, "アーマード係長": 31, "ギアスパー": 31, "ガスマスクカウボーイ": 31, "エコロ爺": 28, "ダイナマイトマン": 28, "ウマボーン": 28, "スタッドレス": 28, "ポイズン": 28, "ブンブンマン": 28, "ひょっとこ": 28, "赤鼻": 28, "オールバックマン": 28, "モヒカン": 28, "肩パッド": 28, "ミズデッポウ": 28, "チェリオン": 28, "ファンタス": 28, "音速のソニック": 37, "怪人王オロチ": 40, "ギョロギョロ": 37, "黒い精子": 40, "エビル天然水": 37, "ブサイク大総統": 37, "ハグキ": 37, "ゴウケツ（ワンパンマン）": 37, "ホームレス帝": 37, "深海王": 37, "ボロス": 42, "ワクチンマン": 37, "蚊娘": 34, "獣王（ワンパンマン）": 34, "武装ゴリラ": 34, "阿修羅カブト": 37, "メルザルガルド": 37, "ゲリュガンシュプ": 34, "グロールバース": 34, "フェニックス男": 34} as Record<string,number>)[c.name]; if (opmDef) return opmDef; // nda-opm-99-v1 指定ぼうぎょ
  const yw3Def = ({ "アチャー":22, "枕返し":34, "ぶようじん坊":20, "がらあきん坊":24, "さきがけの助":26, "ダラケ刀":27, "ザンバラ刀":31, "ダララだんびら":34, "かたづ家来":29, "アライ魔将":38, "獅子まる":24, "万尾獅子":33, "おこ武者":21, "くしゃ武者":36, "なまなまはげ":24, "ちからモチ":38, "やきモチ":36, "一瞬ボーイ":22, "寝ブタ":34, "ねぶた":26, "ひつま武士":26, "ひまつ武士":32, "ダメジャー":21, "ダメジャナイン":27, "カブトさん":38, "ゲンマ将軍":40, "黄泉ゲンスイ":42, "おにぎり侍":24, "焼きおに斬り":31, "あかなめ":22, "総ナメ":33, "ガチン小僧":23, "天下無僧":28, "ニクヤ鬼":34, "シラ切りスズメ":21, "ベンケイ":36, "からくりベンケイ":38, "グラグライオン":30, "とどろき獅子":34, "しょうブシ":25, "まさむね":27, "むらまさ":31, "くさなぎ":30, "フユニャン":24, "妖怪ガッツK":26, "妖怪ガッツF":27, "いばる〜ん":28, "やまと":25, "カブキ猿":22, "クワノ武士":32, "クワガ大将":34, "オオクワノ神":36, "マスクドニャーン":33, "モモタロニャン":40, "ニャン騎士":45, "ブリー隊長":28, "ブリー元帥":35, "鬼食い":38, "いのちとり":36, "ヒカリオロチ":24, "鬼蜘蛛":38, "ハンゾウ":27, "コタロウ":29, "椿姫":24, "さかさっ傘":22, "化け草履":26, "パッカー":32, "口すべらし":21, "ズルズルづる":25, "かぜカモ":28, "つづかな僧":20, "やめたい師":24, "もうせん和尚":27, "わすれん帽":20, "メゾン・ドワスレ":30, "ばか頭巾":20, "そらミミズク":23, "じごくミミズク":42, "ナンデナン":26, "そーナンだー":36, "のっぺら坊":31, "ハナホ人":21, "ひじょうぐち":26, "まるナゲット":29, "ピントコーン":34, "カラヤブリ":38, "わらえ姉":24, "青くちびる":23, "ババァーン":30, "ドクロ婆":22, "モテモ天":25, "モテマクール":29, "モテヌス":35, "一旦ゴメン":27, "あやまり倒し":36, "こえんら":20, "えんらえんら":28, "でんぱく小僧":26, "でんじん":39, "おでんじん":41, "はつでんしん":34, "U.S.O.":27, "アペリカン":24, "フウ2":26, "スットン卿":22, "家ーイ":31, "レインボーン":20, "ペラペライオン":30, "まぼ老師":25, "かげ老師":23, "ほう老師":29, "さとりちゃん":28, "よつめ":33, "うんがい鏡":30, "うんがい三面鏡":38, "ヤミ鏡":36, "セバスチャン":27, "せいでん鬼":26, "なぞトキ":25, "紙かくし":28, "ヒマ神":24, "ミス・テリー":28, "ニャン魔女":25, "オトナカイ":27, "天狗":36, "ほむら天狗":33, "犬神":38, "ぬえ":32, "風魔猿":31, "鬼ガマ":30, "バニー・ミント":26, "スノーラビィ":29, "マイッカー":34, "だるだるま":40, "だるまっちょ":38, "ゴリだるま":35, "うらや飯":36, "プライ丼":42, "迷い車":37, "だっせんしゃ":39, "ドキ土器":30, "怒気ドキ土器":38, "ムリカベ":36, "むりだ城":44, "シロカベ":45, "ゴクドー":31, "アニ鬼":34, "ブルックりん":33, "あまん汁":27, "ギュウ汁":35, "ポン骨":24, "リボーン":36, "ヨロイさん":38, "モノマネキン":32, "オーバーガー":29, "魔ウンテン":39, "トオセンボン":37, "くろがねセンボン":41, "すもうどん":31, "横綱うどん":38, "あっそう山":38, "あそっ火山":40, "モレゾウ":26, "プルファント":33, "ガマンモス":44, "雷蔵":24, "ヒライ神":34, "あっけら艦":32, "シレイ艦":42, "あせっか鬼":31, "シングコング":30, "カメッパ":34, "おくらいり":36, "カクさん":29, "ふじのやま":38, "さくらのじま":39, "ドウカク":37, "ギンカク":40, "キンカク":41, "プラチナカク":45, "イヌニャン":24, "武者かぶと":37, "かぶと無双":39, "オオツノノ神":43, "キンタロニャン":31, "ステーキング":38, "ロボニャンF型":40, "ロボニャンUSA":34, "だいだらぼっち":41, "うみぼうず":44, "大ガマ":36, "大やもり":39, "赤鬼":35, "青鬼":37, "黒鬼":42, "ザ・シャーク":40, "エル・シャクレロ":43, "スカイシャリマン":45, "びきゃく":21, "ピヨピヨコ":22, "ほっとけーキ":24, "いきあたりバッタ":21, "しゃれこ婦人":26, "カラカラさん":28, "ほね美人":31, "セミまる":22, "カゲまる":27, "ヒグラシまる":29, "こてんパン":30, "大化ケット":36, "ガリ王子":33, "アンビリバ坊":20, "バッド坊や":30, "激辛ボーイ":28, "つらがわり":25, "コンたん":22, "わかランナー":26, "寝コロンブス":27, "デモネード":29, "バク":30, "ハク":26, "おバク様":31, "江戸っ子パンダ":24, "大江戸忍者パンダ":28, "カンペちゃん":23, "無茶ぶりっ子":25, "たびガッパ":30, "なみガッパ":33, "Bジバニャン":29, "ジバニャンS":32, "ジバニャン劉備":36, "アカマル":27, "トゲニャン":34, "ワルニャン":30, "Bコマさん":28, "コマさんS":35, "コマさん孫策":38, "ジバコマ":29, "とらじろう":37, "コマじろうS":40, "雨女":27, "ばくそく":24, "ナンスカンク":26, "おきラクーン":32, "おとなブル":25, "たまのこし":36, "キュン太郎":28, "ズキュキュン太":30, "裏キュン太":29, "ケマモン":31, "ワンダーニャン":33, "ジェットニャン":26, "サルニャン":24, "トムニャン":30, "KKブラザーズ":29, "ゆきおんな":32, "百鬼姫":38, "メロンニャン":35, "ミカンニャン":31, "キウイニャン":40, "ブドウニャン":24, "イチゴニャン":21, "スイカニャン":38, "ルビーニャン":29, "ロボガッパ":36, "ロボコマ":34, "セーラーニャン":25, "レッドJ":27, "マイティードッグ":41, "かまいたち":26, "チョコボニャン":28, "モーグリニャン":24, "ぷにニャン":30, "ぷにコマ":31, "スシジバ":26, "天コマ":33, "河童":32, "水虎":38, "マスターニャーダ":35, "烏天狗":30, "カルラ":28, "モ作":34, "ハーモリー":24, "うらやましろう":20, "つまみぐいのすけ":25, "ワカメ☆スター":23, "モズク先生":21, "くいい爺":30, "こめ爺":31, "ハングリーG":29, "キズナメコ":22, "キズナース":27, "砂夫":28, "大山砂夫":38, "風呂ずきん":30, "ふろーラル":36, "アフロ13":35, "テンテコ米":33, "あしたガール":26, "どっちつかず":24} as Record<string,number>)[c.name]; if (yw3Def) return yw3Def; // nda-yw3-300-v1 指定ぼうぎょ
  // nda-saitama-ur99-v1: サイタマのぼうぎょは99
  if (c.name === "サイタマ") return 99;
  if (c.name === "甘露寺蜜璃") return 36; // nda-mitsuri-v1 指定ぼうぎょ36
  if (c.name === "猗窩座") return 39; // nda-akaza-v1 指定ぼうぎょ39
  if (c.name === "セーニャ（覚醒）" || (c.name === "セーニャ" && c.subElementId === "wind")) return 41; // nda-senya-v1 覚醒ぼうぎょ41
  if (c.name === "ベロニカ") return 30; // nda-veronica-v1 指定ぼうぎょ30
  if (c.name === "セーニャ") return 35; // nda-senya-v1 通常ぼうぎょ35
  if (c.name === "我妻善逸") return 31; // nda-zenitsu-v1 指定ぼうぎょ31
  if (c.name === "我妻善逸（覚醒）") return 34; // nda-zenitsu-v1 指定ぼうぎょ34
  if (c.name === "重音テト") return 37; // nda-teto-v2 指定ぼうぎょ37
  if (c.name === "リンネー") return 36; // nda-linnay-v1 指定ぼうぎょ36
  if (c.name === "葉瞬光") return 36; // nda-ye-shunguang-v1 指定ぼうぎょ36
  if (c.name === "ハガネール" || c.name === "メガハガネール") return 45; // nda-steelix-v2 指定ぼうぎょ45（メガも同値で劣化させない）
  if (c.name === "デスバーン") return 42; // nda-runerigus-v2 指定ぼうぎょ42
  if (c.name === "レミエール・ダン") return 35; // nda-remielle-dan-v1 指定ぼうぎょ35
  if (c.name === "ジャローダ") return 36; // nda-serperior-v2 指定ぼうぎょ36
  if (c.name === "デスカーン") return 45; // nda-cofagrigus-v2 指定ぼうぎょ45
  if (c.name === "バクオング") return 34; // nda-exploud-v2 指定ぼうぎょ34
  if (c.name === "マスカーニャ") return 33; // nda-meowscarada-v2 指定ぼうぎょ33
  if (c.name === "コライドン") return 40; // nda-koraidon-v2 指定ぼうぎょ40
  if (c.name === "ミライドン") return 38; // nda-miraidon-v2 指定ぼうぎょ38
  if (c.name === "シャガルマガラ") return 39; // nda-shagaru-v2 指定ぼうぎょ39
  if (c.name === "ハバタクカミ") return 35; // nda-fluttermane-v2 指定ぼうぎょ35
  if (c.name === "ベラトリックス・レストレンジ") return 34; // nda-bellatrix-v1 指定ぼうぎょ34
  if (c.name === "ドラム") return 36; // nda-drum-vivant-v2 指定ぼうぎょ36
  if (c.name === "ジェーン・ドゥ" && (c.species === "zzjane-ex" || c.epithet === "パッションの舞踏者" || c.abilityName === "パッション" || c.skill1Name === "サルコウジャンプ")) return 38; // nda-ex-jane-formal-v1 EX正式ぼうぎょ38（同名のためEX判別）
  if (c.name === "ジェーン・ドゥ") return 35; // nda-jane-doe-v2 指定ぼうぎょ35
  if (c.name === "リンドヴェルヌ・サンブリンガー") return 42; // nda-lindverne-v1 指定ぼうぎょ42
  if (c.name === "もつあきのガキ") return 30; // nda-motsuaki-gaki-v1 指定ぼうぎょ30
  if (c.name === "テツノブジン") return 35; // nda-ironvaliant-v2 指定ぼうぎょ35
  if (c.name === "尾張") return 42; // nda-owari-v1 指定ぼうぎょ42
  if (c.name === "ブラッキー") return 47; // nda-umbreon-v2 指定ぼうぎょ47
  if (c.name === "イヴォンヌ") return 36; // nda-yvonne-v1 指定ぼうぎょ36
  if (c.name === "セイカ") return 38; // nda-seika-za-v1 指定ぼうぎょ38
  if (c.name === "紅殻魔スコルパイド") return 42; // nda-scorpiad-v1 指定ぼうぎょ42
  if (c.name === "もぐらねこ") return 30; if (c.name === "つよつよドラゴン") return 34; if (c.name === "さいきょーペンギン") return 40; if (c.name === "エレキビー") return 28; if (c.name === "サラマンド") return 30; if (c.name === "タートルキング") return 42; if (c.name === "お祭り男") return 28; if (c.name === "ウルトラバード") return 30; if (c.name === "モンスタービートル") return 38; if (c.name === "バーバリアン") return 30; // nda-rei-cards-v1 nda-ep2-wave2-v1 nda-tutorial-foes-v1 指定ぼうぎょ
  if (c.name === "ソーサラー") return 38; // nda-sorcerer-mission-v1 指定ぼうぎょ38
  if (c.name === "ネムリン") return 40; // nda-nemurin-mission-v1 指定ぼうぎょ40
  if (c.name === "ジェノス") return 38; // nda-genos-v2 指定ぼうぎょ38
  if (c.name === "五条悟") return 42; // nda-gojo-v2 指定ぼうぎょ42
  if (c.name === "ビーデル") return 33; // nda-videl-v1 指定ぼうぎょ33
  if (c.name === "イベルタル") return 38; // nda-yveltal-v2 指定ぼうぎょ38
  if (c.name === "シーサー") return 34; // nda-shisa-v2 指定ぼうぎょ34
  if (c.name === "スベテ・ウバウネ") return 42; // nda-subete-ubaune-v1 指定ぼうぎょ42
  if (c.name === "アイリス（ポケモンBW2）") return 38; // nda-iris-bw2-v1 指定ぼうぎょ38
  if (c.name === "アナーキー・ストッキング") return 37; // nda-anarchy-stocking-v1 指定ぼうぎょ37
  if (c.name === "コルニ（ポケモンZA）") return 37; // nda-koruni-za-v1 指定ぼうぎょ37
  if (c.name === "草薙素子") return 40; // nda-motoko-v1 指定ぼうぎょ40
  if (c.name === "マリィ") return 36; // nda-marie-v1 指定ぼうぎょ36
  if (c.name === "リーリエ") return 39; // nda-lillie-v1 指定ぼうぎょ39
  if (c.name === "赤井秀一") return 40; // nda-akai-v1 指定ぼうぎょ40
  if (c.name === "初音ミク") return 36; // nda-miku-v1 指定ぼうぎょ36
  if (c.name === "ヒカリ（ポケットモンスター）" || (c.name === "ヒカリ" && c.elementId === "water")) return 37; // nda-hikari-v3 指定ぼうぎょ37（旧裸名所持行含む）
  if (c.name === "コニー・スプリンガー") return 33; // nda-connie-v1 指定ぼうぎょ33
  if (c.name === "佐野万次郎（マイキー）" || c.name === "佐野万次郎" || c.name === "マイキー") return 38; // nda-mikey-v1 指定ぼうぎょ38
  if (c.name === "坂田銀時") return 40; // nda-gintoki-v1 指定ぼうぎょ40
  const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
  const vary = (hashName(c.name) % 7) - 3;
  const def =
    26 +
    (classBonus[c.classId ?? ""] ?? 0) +
    (elemBonus[c.elementId ?? ""] ?? 0) +
    Math.round((elemBonus[c.subElementId ?? ""] ?? 0) / 2) +
    clamp(Math.round((c.hp - 950) / 150), -3, 6) +
    clamp(Math.round((35 - c.spd) / 8), -3, 3) +
    clamp(Math.round((35 - c.atk) / 10), -2, 2) +
    vary;
  return clamp(def, 15, 48);
}
export function defenseForCard(c: Parameters<typeof defenseForCardRaw>[0]): number {
  return clampAbsStat(defenseForCardRaw(c)); // nda-abs-stat-max-255-v1
}

export function extraFixedCard(name: string, c: ExtraCfg): GeneratedCard {
  return {
    name, epithet: c.epithet, classId: c.classId, elementId: c.elementId, rarity: "ultra",
    hp: c.hp, atk: c.atk, intel: Math.max(10, c.atk - 4), def: defenseForCard({ name, hp: c.hp, atk: c.atk, spd: c.spd, classId: c.classId, elementId: c.elementId, subElementId: c.subElementId }), spd: c.spd,
    skill1Name: c.s1[0], skill1Power: c.s1[1], skill1Desc: c.d1 ?? null, skill1Element: c.s1[2],
    skill2Name: c.s2[0], skill2Power: c.s2[1], skill2Desc: c.d2 ?? null, skill2Element: c.s2[2],
    abilityName: c.ab?.[0] ?? null, abilityDesc: c.ab?.[1] ?? null, subElementId: c.subElementId,
    appearance: { species: c.species, form: c.form, skin: c.skin, hairStyle: 0, hair: c.hair, primary: c.primary, secondary: c.secondary, accent: c.accent, headgear: "none", weapon: "none", back: "none", eye: "#20242e" },
    scene: sceneForElement(c.elementId),
  };
}
// ポムケン / ミオリー / ハブロウ are this game's 第9世代の御三家
// (generation-9 starter trio): ポムケン the fire starter, ミオリー
// the water starter and ハブロウ the grass starter (grass fights
// as ウィンド in this game), with starter-style generated art.
