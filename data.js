/*
  Dead By Daylight Mastery Challenge
  Path scheme:
  - Survivor perk icons: images/perks/<id>.png
  - Killer perk icons:   images/killer-perks/<id>.png
  - Killer portraits:    images/killers/<id>.png
  - Item icons:          images/items/<id>.png

  To expand the challenge, add new entries to SURVIVOR_PERKS, KILLER_PERKS, KILLERS, or ITEMS.
*/

const ASSET_PATHS = {
  survivorPerk: id => `images/perks/${id}.png`,
  killerPerk: id => `images/killer-perks/${id}.png`,
  killer: id => `images/killers/${id}.png`,
  item: id => `images/items/${id}.png`,
};

const SURVIVOR_PERKS = [
  { id: "a-place-for-us", name: "A place for us" },
  { id: "ace-in-the-hole", name: "Ace in the hole" },
  { id: "adrenaline", name: "Adrenaline" },
  { id: "aftercare", name: "Aftercare" },
  { id: "alert", name: "Alert" },
  { id: "any-means-necessary", name: "Any means necessary" },
  { id: "apocalyptic-ingenuity", name: "Apocalyptic ingenuity" },
  { id: "appraisal", name: "Appraisal" },
  { id: "autodidact", name: "Autodidact" },
  { id: "babysitter", name: "Babysitter" },
  { id: "background-player", name: "Background player" },
  { id: "bada-bada-boom", name: "Bada bada boom" },
  { id: "balanced-landing", name: "Balanced landing" },
  { id: "bardic-inspiration", name: "Bardic inspiration" },
  { id: "best-gift-ever", name: "Best Gift Ever" },
  { id: "better-than-new", name: "Better than new" },
  { id: "better-together", name: "Better together" },
  { id: "bite-the-bullet", name: "Bite the bullet" },
  { id: "blast-mine", name: "Blast mine" },
  { id: "blood-pact", name: "Blood pact" },
  { id: "blood-rush", name: "Blood rush" },
  { id: "boil-over", name: "Boil over" },
  { id: "bond", name: "Bond" },
  { id: "boon-circle-of-healing", name: "Boon: Circle of healing" },
  { id: "boon-dark-theory", name: "Boon: Dark theory" },
  { id: "boon-exponential", name: "Boon: Exponential" },
  { id: "boon-illumination", name: "Boon: Illumination" },
  { id: "boon-shadowstep", name: "Boon: Shadowstep" },
  { id: "boon-steadfast", name: "Boon: Steadfast" },
  { id: "borrowed-time", name: "Borrowed time" },
  { id: "botany-knowledge", name: "Botany knowledge" },
  { id: "breakdown", name: "Breakdown" },
  { id: "breakout", name: "Breakout" },
  { id: "buckle-up", name: "Buckle up" },
  { id: "built-to-last", name: "Built to last" },
  { id: "calm-spirit", name: "Calm Spirit" },
  { id: "camaraderie", name: "Camaraderie" },
  { id: "champion-of-light", name: "Champion of light" },
  { id: "change-of-plan", name: "Change of plan" },
  { id: "chemical-trap", name: "Chemical trap" },
  { id: "clairvoyance", name: "Clairvoyance" },
  { id: "clean-break", name: "Clean break" },
  { id: "come-and-get-me", name: "Come and get me!" },
  { id: "conviction", name: "Conviction" },
  { id: "corrective-action", name: "Corrective action" },
  { id: "counterforce", name: "Counterforce" },
  { id: "cross-examination", name: "Cross-Examination" },
  { id: "cut-loose", name: "Cut loose" },
  { id: "dance-with-me", name: "Dance with me" },
  { id: "dark-sense", name: "Dark sense" },
  { id: "dead-hard", name: "Dead hard" },
  { id: "deadline", name: "Deadline" },
  { id: "deception", name: "Deception" },
  { id: "decisive-strike", name: "Decisive strike" },
  { id: "deja-vu", name: "Deja vu" },
  { id: "deliverance", name: "Deliverance" },
  { id: "desperate-measures", name: "Desperate measures" },
  { id: "detectives-hunch", name: "Detective's hunch" },
  { id: "distortion", name: "Distortion" },
  { id: "diversion", name: "Diversion" },
  { id: "do-no-harm", name: "Do no harm" },
  { id: "dramaturgy", name: "Dramaturgy" },
  { id: "duty-of-care", name: "Duty of care" },
  { id: "empathic-connection", name: "Empathic connection" },
  { id: "empathy", name: "Empathy" },
  { id: "extrasensory-perception", name: "Extrasensory perception" },
  { id: "exultation", name: "Exultation" },
  { id: "eyes-of-belmont", name: "Eyes of belmont" },
  { id: "fast-track", name: "Fast track" },
  { id: "finesse", name: "Finesse" },
  { id: "five-moves-ahead", name: "Five moves ahead" },
  { id: "fixated", name: "Fixated" },
  { id: "flashbang", name: "Flashbang" },
  { id: "flip-flop", name: "Flip-flop" },
  { id: "flow-state", name: "Flow state" },
  { id: "fogwise", name: "Fogwise" },
  { id: "for-the-people", name: "For the people" },
  { id: "friendly-competition", name: "Friendly competition" },
  { id: "fruits-of-your-labor", name: "Fruits of Your Labor" },
  { id: "ghost-notes", name: "Ghost notes" },
  { id: "hardened", name: "Hardened" },
  { id: "head-on", name: "Head on" },
  { id: "hope", name: "Hope" },
  { id: "hyperfocus", name: "Hyperfocus" },
  { id: "inner-focus", name: "Inner focus" },
  { id: "inner-strength", name: "Inner strength" },
  { id: "invocation-treacherous-crows", name: "Invocation: Treacherous crows" },
  { id: "invocation-weaving-spiders", name: "Invocation: Weaving spiders" },
  { id: "iron-will", name: "Iron will" },
  { id: "kindred", name: "Kindred" },
  { id: "last-stand", name: "Last stand" },
  { id: "leader", name: "Leader" },
  { id: "left-behind", name: "Left behind" },
  { id: "lend-a-hand", name: "Lend a Hand" },
  { id: "light-footed", name: "Light-footed" },
  { id: "lightweight", name: "Lightweight" },
  { id: "lithe", name: "Lithe" },
  { id: "low-profile", name: "Low profile" },
  { id: "lucky-break", name: "Lucky break" },
  { id: "lucky-star", name: "Lucky star" },
  { id: "made-for-this", name: "Made for this" },
  { id: "mettle-of-man", name: "Mettle of man" },
  { id: "mirrored-illusion", name: "Mirrored illusion" },
  { id: "moment-of-glory", name: "Moment of glory" },
  { id: "no-mither", name: "No mither" },
  { id: "no-one-left-behind", name: "No one left behind" },
  { id: "object-of-obsession", name: "Object of Obsession" },
  { id: "off-the-record", name: "Off the record" },
  { id: "one-two-three-four", name: "One-two-three-four!" },
  { id: "open-handed", name: "Open-handed" },
  { id: "overcome", name: "Overcome" },
  { id: "overzealous", name: "Overzealous" },
  { id: "parental-guidance", name: "Parental guidance" },
  { id: "pharmacy", name: "Pharmacy" },
  { id: "plot-twist", name: "Plot twist" },
  { id: "plunderers-instinct", name: "Plunderer's instinct" },
  { id: "poised", name: "Poised" },
  { id: "potential-energy", name: "Potential energy" },
  { id: "power-struggle", name: "Power struggle" },
  { id: "premonition", name: "Premonition" },
  { id: "prove-thyself", name: "Prove thyself" },
  { id: "quick-quiet", name: "Quick & quiet" },
  { id: "quick-gambit", name: "Quick gambit" },
  { id: "rapid-response", name: "Rapid response" },
  { id: "reactive-healing", name: "Reactive healing" },
  { id: "reassurance", name: "Reassurance" },
  { id: "red-herring", name: "Red herring" },
  { id: "repressed-alliance", name: "Repressed alliance" },
  { id: "residual-manifest", name: "Residual manifest" },
  { id: "resilience", name: "Resilience" },
  { id: "resurgence", name: "Resurgence" },
  { id: "road-life", name: "Road life" },
  { id: "rookie-spirit", name: "Rookie spirit" },
  { id: "saboteur", name: "Saboteur" },
  { id: "salvations-cry", name: "Salvation's Cry" },
  { id: "scavenger", name: "Scavenger" },
  { id: "scene-partner", name: "Scene partner" },
  { id: "second-wind", name: "Second wind" },
  { id: "self-care", name: "Self-care" },
  { id: "self-preservation", name: "Self-preservation" },
  { id: "shared-trauma", name: "Shared Trauma" },
  { id: "shoulder-the-burden", name: "Shoulder the burden" },
  { id: "slippery-meat", name: "Slippery meat" },
  { id: "small-game", name: "Small game" },
  { id: "smash-hit", name: "Smash hit" },
  { id: "sole-survivor", name: "Sole survivor" },
  { id: "solidarity", name: "Solidarity" },
  { id: "soul-guard", name: "Soul guard" },
  { id: "specialist", name: "Specialist" },
  { id: "spine-chill", name: "Spine chill" },
  { id: "sprint-burst", name: "Sprint burst" },
  { id: "stake-out", name: "Stake out" },
  { id: "still-sight", name: "Still sight" },
  { id: "streetwise", name: "Streetwise" },
  { id: "strength-in-shadows", name: "Strength in shadows" },
  { id: "teamwork-collective-stealth", name: "Teamwork: Collective stealth" },
  { id: "teamwork-full-circuit", name: "Teamwork: Full circuit" },
  { id: "teamwork-power-of-two", name: "Teamwork: Power of two" },
  { id: "teamwork-soft-spoken", name: "Teamwork: Soft-spoken" },
  { id: "teamwork-throw-down", name: "Teamwork: Throw down" },
  { id: "teamwork-toughen-up", name: "Teamwork: Toughen up" },
  { id: "technician", name: "Technician" },
  { id: "tenacity", name: "Tenacity" },
  { id: "this-is-not-happening", name: "This is not happening" },
  { id: "troubleshooter", name: "Troubleshooter" },
  { id: "unbreakable", name: "Unbreakable" },
  { id: "up-the-ante", name: "Up the ante" },
  { id: "urban-evasion", name: "Urban evasion" },
  { id: "valkyries-rage", name: "Valkyrie's Rage" },
  { id: "vigil", name: "Vigil" },
  { id: "visionary", name: "Visionary" },
  { id: "wake-up", name: "Wake up!" },
  { id: "we-see-you", name: "We see you" },
  { id: "well-make-it", name: "We'll make it" },
  { id: "were-gonna-live-forever", name: "We're gonna live forever" },
  { id: "wicked", name: "Wicked" },
  { id: "wide-open-throttle", name: "Wide Open Throttle" },
  { id: "windows-of-opportunity", name: "Windows of opportunity" },
  { id: "wiretap", name: "Wiretap" }
];

const KILLER_PERKS = [
  { id: "a-nurses-calling", name: "A Nurse's Calling" },
  { id: "agitation", name: "Agitation" },
  { id: "alien-instinct", name: "Alien Instinct" },
  { id: "all-shaking-thunder", name: "All-Shaking Thunder" },
  { id: "awakened-awareness", name: "Awakened Awareness" },
  { id: "bamboozle", name: "Bamboozle" },
  { id: "barbecue-chilli", name: "Barbecue & Chilli" },
  { id: "batteries-included", name: "Batteries Included" },
  { id: "beast-of-prey", name: "Beast of Prey" },
  { id: "bitter-murmur", name: "Bitter Murmur" },
  { id: "blood-echo", name: "Blood Echo" },
  { id: "blood-warden", name: "Blood Warden" },
  { id: "bloodhound", name: "Bloodhound" },
  { id: "brutal-strength", name: "Brutal Strength" },
  { id: "call-of-brine", name: "Call of Brine" },
  { id: "celestial-witness", name: "Celestial Witness" },
  { id: "corrupt-intervention", name: "Corrupt Intervention" },
  { id: "coulrophobia", name: "Coulrophobia" },
  { id: "coup-de-grace", name: "Coup de Grâce" },
  { id: "cruel-limits", name: "Cruel Limits" },
  { id: "dark-arrogance", name: "Dark Arrogance" },
  { id: "dark-devotion", name: "Dark Devotion" },
  { id: "darkness-revealed", name: "Darkness Revealed" },
  { id: "dead-mans-switch", name: "Dead Man's Switch" },
  { id: "deadlock", name: "Deadlock" },
  { id: "deathbound", name: "Deathbound" },
  { id: "deerstalker", name: "Deerstalker" },
  { id: "discordance", name: "Discordance" },
  { id: "dissolution", name: "Dissolution" },
  { id: "distressing", name: "Distressing" },
  { id: "dominance", name: "Dominance" },
  { id: "dragons-grip", name: "Dragon's Grip" },
  { id: "dying-light", name: "Dying Light" },
  { id: "enduring", name: "Enduring" },
  { id: "eruption", name: "Eruption" },
  { id: "fire-up", name: "Fire Up" },
  { id: "forced-hesitation", name: "Forced Hesitation" },
  { id: "forced-penance", name: "Forced Penance" },
  { id: "forever-entwined", name: "Forever Entwined" },
  { id: "franklins-demise", name: "Franklin's Demise" },
  { id: "friends-til-the-end", name: "Friends 'til the End" },
  { id: "funny-business", name: "Funny Business" },
  { id: "furtive-chase", name: "Furtive Chase" },
  { id: "game-afoot", name: "Game Afoot" },
  { id: "gearhead", name: "Gearhead" },
  { id: "genetic-limits", name: "Genetic Limits" },
  { id: "grim-embrace", name: "Grim Embrace" },
  { id: "haywire", name: "Haywire" },
  { id: "help-wanted", name: "Help Wanted" },
  { id: "hex-blood-favour", name: "Hex: Blood Favour" },
  { id: "hex-crowd-control", name: "Hex: Crowd Control" },
  { id: "hex-devour-hope", name: "Hex: Devour Hope" },
  { id: "hex-face-the-darkness", name: "Hex: Face the Darkness" },
  { id: "hex-haunted-ground", name: "Hex: Haunted Ground" },
  { id: "hex-hive-mind", name: "Hex: Hive Mind" },
  { id: "hex-huntress-lullaby", name: "Hex: Huntress Lullaby" },
  { id: "hex-no-one-escapes-death", name: "Hex: No One Escapes Death" },
  { id: "hex-nothing-but-misery", name: "Hex: Nothing but Misery" },
  { id: "hex-overture-of-doom", name: "Hex: Overture of Doom" },
  { id: "hex-pentimento", name: "Hex: Pentimento" },
  { id: "hex-plaything", name: "Hex: Plaything" },
  { id: "hex-retribution", name: "Hex: Retribution" },
  { id: "hex-ruin", name: "Hex: Ruin" },
  { id: "hex-scared-to-death", name: "Hex: Scared to Death" },
  { id: "hex-the-third-seal", name: "Hex: The Third Seal" },
  { id: "hex-thrill-of-the-hunt", name: "Hex: Thrill of the Hunt" },
  { id: "hex-two-can-play", name: "Hex: Two Can Play" },
  { id: "hex-under-your-thumb", name: "Hex: Under Your Thumb" },
  { id: "hex-undying", name: "Hex: Undying" },
  { id: "hex-wretched-fate", name: "Hex: Wretched Fate" },
  { id: "hoarder", name: "Hoarder" },
  { id: "hubris", name: "Hubris" },
  { id: "human-greed", name: "Human Greed" },
  { id: "hysteria", name: "Hysteria" },
  { id: "im-all-ears", name: "I'm All Ears" },
  { id: "infectious-fright", name: "Infectious Fright" },
  { id: "insidious", name: "Insidious" },
  { id: "iron-grasp", name: "Iron Grasp" },
  { id: "iron-maiden", name: "Iron Maiden" },
  { id: "kill-spree", name: "Kill Spree" },
  { id: "knock-out", name: "Knock Out" },
  { id: "languid-touch", name: "Languid Touch" },
  { id: "laughingstock", name: "Laughingstock" },
  { id: "lay-waste", name: "Lay Waste" },
  { id: "lethal-pursuer", name: "Lethal Pursuer" },
  { id: "leverage", name: "Leverage" },
  { id: "lightborn", name: "Lightborn" },
  { id: "machine-learning", name: "Machine Learning" },
  { id: "mad-grit", name: "Mad Grit" },
  { id: "make-your-choice", name: "Make your Choice" },
  { id: "merciless-storm", name: "Merciless Storm" },
  { id: "mindbreaker", name: "Mindbreaker" },
  { id: "monitor-abuse", name: "Monitor & Abuse" },
  { id: "nemesis", name: "Nemesis" },
  { id: "no-quarter", name: "No quarter" },
  { id: "no-way-out", name: "No way out" },
  { id: "none-are-free", name: "None are free" },
  { id: "nowhere-to-hide", name: "Nowhere to Hide" },
  { id: "oppression", name: "Oppression" },
  { id: "overcharge", name: "Overcharge" },
  { id: "overwhelming-presence", name: "Overwhelming Presence" },
  { id: "phantom-fear", name: "Phantom Fear" },
  { id: "play-with-your-food", name: "Play with your food" },
  { id: "pop-goes-the-weasel", name: "Pop goes the weasel" },
  { id: "predator", name: "Predator" },
  { id: "rancor", name: "Rancor" },
  { id: "rampage", name: "Rampage" },
  { id: "rapid-brutality", name: "Rapid Brutality" },
  { id: "ravenous", name: "Ravenous" },
  { id: "remember-me", name: "Remember Me" },
  { id: "save-the-best-for-last", name: "Save the best for last" },
  { id: "scourge-hook-floods-of-rage", name: "Scourge Hook: Floods of Rage" },
  { id: "scourge-hook-gift-of-pain", name: "Scourge Hook: Gift of Pain" },
  { id: "scourge-hook-hangmans-trick", name: "Scourge Hook: Hangman's Trick" },
  { id: "scourge-hook-jagged-compass", name: "Scourge Hook: Jagged Compass" },
  { id: "scourge-hook-monstrous-shrine", name: "Scourge Hook: Monstrous Shrine" },
  { id: "scourge-hook-pain-resonance", name: "Scourge Hook: Pain Resonance" },
  { id: "secret-project", name: "Secret Project" },
  { id: "septic-touch", name: "Septic Touch" },
  { id: "shadowborn", name: "Shadowborn" },
  { id: "shattered-hope", name: "Shattered Hope" },
  { id: "silent-shadow", name: "Silent Shadow" },
  { id: "sloppy-butcher", name: "Sloppy Butcher" },
  { id: "spies-from-the-shadows", name: "Spies from the Shadows" },
  { id: "spirit-fury", name: "Spirit Fury" },
  { id: "starstruck", name: "Starstruck" },
  { id: "stridor", name: "Stridor" },
  { id: "superior-anatomy", name: "Superior Anatomy" },
  { id: "surge", name: "Surge" },
  { id: "surveillance", name: "Surveillance" },
  { id: "thwack", name: "THWACK!" },
  { id: "terminus", name: "Terminus" },
  { id: "territorial-imperative", name: "Territorial Imperative" },
  { id: "thanatophobia", name: "Thanatophobia" },
  { id: "thrilling-tremors", name: "Thrilling Tremors" },
  { id: "tinkerer", name: "Tinkerer" },
  { id: "trail-of-torment", name: "Trail of Torment" },
  { id: "turn-back-the-clock", name: "Turn Back the Clock" },
  { id: "ultimate-weapon", name: "Ultimate Weapon" },
  { id: "unbound", name: "Unbound" },
  { id: "undone", name: "Undone" },
  { id: "unforeseen", name: "Unforeseen" },
  { id: "unnerving-presence", name: "Unnerving Presence" },
  { id: "unrelenting", name: "Unrelenting" },
  { id: "wandering-eye", name: "Wandering Eye" },
  { id: "weave-attunement", name: "Weave Attunement" },
  { id: "whispers", name: "Whispers" },
  { id: "zanshin-tactics", name: "Zanshin Tactics" }
];

const KILLERS = [
  { id: "trapper", name: "Trapper" },
  { id: "wraith", name: "Wraith" },
  { id: "hillbilly", name: "Hillbilly" },
  { id: "nurse", name: "Nurse" },
  { id: "shape", name: "Shape" },
  { id: "hag", name: "Hag" },
  { id: "doctor", name: "Doctor" },
  { id: "cannibal", name: "Cannibal" },
  { id: "huntress", name: "Huntress" },
  { id: "nightmare", name: "Nightmare" },
  { id: "pig", name: "Pig" },
  { id: "clown", name: "Clown" },
  { id: "spirit", name: "Spirit" },
  { id: "legion", name: "Legion" },
  { id: "plague", name: "Plague" },
  { id: "ghostface", name: "Ghostface" },
  { id: "demogorgon", name: "Demogorgon" },
  { id: "oni", name: "Oni" },
  { id: "deathslinger", name: "Deathslinger" },
  { id: "executioner", name: "Executioner" },
  { id: "blight", name: "Blight" },
  { id: "twins", name: "Twins" },
  { id: "trickster", name: "Trickster" },
  { id: "nemesis", name: "Nemesis" },
  { id: "cenobite", name: "Cenobite" },
  { id: "artist", name: "Artist" },
  { id: "onryo", name: "Onryo" },
  { id: "dredge", name: "Dredge" },
  { id: "mastermind", name: "Mastermind" },
  { id: "knight", name: "Knight" },
  { id: "skull-merchant", name: "Skull Merchant" },
  { id: "singularity", name: "Singularity" },
  { id: "xenomorph", name: "Xenomorph" },
  { id: "good-guy", name: "Good Guy" },
  { id: "unknown", name: "Unknown" },
  { id: "lich", name: "Lich" },
  { id: "dark-lord", name: "Dark Lord" },
  { id: "houndmaster", name: "Houndmaster" },
  { id: "ghoul", name: "Ghoul" },
  { id: "animatronic", name: "Animatronic" },
  { id: "krasue", name: "Krasue" },
  { id: "first", name: "First" },
  { id: "slasher", name: "Slasher" },
  { id: "judgment", name: "Judgment" },
  { id: "terrifier", name: "Terrifier" }
];

const ITEMS = [
  { id: 'medkit', name: 'Medkit' },
  { id: 'toolbox', name: 'Toolbox' },
  { id: 'flashlight', name: 'Flashlight' },
  { id: 'map', name: 'Map' },
  { id: 'key', name: 'Key' },
  { id: 'fog-vial', name: 'Fog Vial' },
  { id: 'no-item', name: 'No Item', noCooldown: true },
];

// Legacy V1 implementation is intentionally kept below as a readable reference.
// DBD Mastery 2.0 uses v2-core.js and v2.js instead.
if (false) {
const SAVE_KEY = 'dbdDualRoleChallengeSaveV1';
const ROLE = { KILLER: 'killer', SURVIVOR: 'survivor' };
const STAGE = { SETUP: 'setup', KILLER_SELECT: 'killer_select', KILLER_PERKS: 'killer_perks', KILLER_RESULT: 'killer_result', SURVIVOR_BUILD: 'survivor_build', SURVIVOR_RESULT: 'survivor_result', COMPLETE: 'complete', DEFEAT: 'defeat' };
const RARITY = { PINK: 'Pink', PURPLE: 'Purple', BLUE: 'Blue', GREEN: 'Green' };
const DIFFICULTY = { NORMAL: 'normal', HARDCORE: 'hardcore' };
const PROGRESS_TIERS = [
  { id: 'ash', name: 'Ash', min: 0 },
  { id: 'bronze', name: 'Bronze', min: 20 },
  { id: 'silver', name: 'Silver', min: 40 },
  { id: 'gold', name: 'Gold', min: 60 },
  { id: 'iridescent', name: 'Iridescent', min: 80 },
];
const SURVIVOR_LOSS_BY_TIER = {
  normal: { ash: 3, bronze: 4, silver: 5, gold: 6, iridescent: 7 },
  hardcore: { ash: 4, bronze: 5, silver: 6, gold: 7, iridescent: 8 },
};
const KILLER_LOSS_BY_TIER = {
  normal: {
    ash: { killers: 1, perks: 4 },
    bronze: { killers: 2, perks: 3 },
    silver: { killers: 3, perks: 2 },
    gold: { killers: 4, perks: 1 },
    iridescent: { killers: 5, perks: 0 },
  },
  hardcore: {
    ash: { killers: 2, perks: 8 },
    bronze: { killers: 4, perks: 6 },
    silver: { killers: 6, perks: 4 },
    gold: { killers: 8, perks: 2 },
    iridescent: { killers: 10, perks: 0 },
  },
};

const $ = id => document.getElementById(id);
let state = loadState() || null;

function defaultState(settings) {
  return {
    started: true,
    settings,
    stage: STAGE.SETUP,
    turn: settings.startRole || ROLE.KILLER,
    checkedSurvivorPerks: [],
    checkedKillerPerks: [],
    checkedKillers: [],
    itemCooldowns: Object.fromEntries(ITEMS.map(i => [i.id, 0])),
    highestRarityAllowed: RARITY.PINK,
    currentDraft: null,
    currentBuild: null,
    defeatReason: null,
    history: [],
    completedRoles: { survivor: false, killer: false },
  };
}

function saveState() { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); }
function loadState() {
  try {
    const loaded = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (!loaded) return null;
    loaded.settings = loaded.settings || {};
    if (!loaded.settings.difficulty) loaded.settings.difficulty = DIFFICULTY.NORMAL;
    if (!loaded.settings.startRole) loaded.settings.startRole = loaded.turn || ROLE.KILLER;
    if (!loaded.highestRarityAllowed) loaded.highestRarityAllowed = loaded.nextSurvivorItemRarity || loaded.nextKillerAddonRarity || RARITY.GREEN;
    loaded.highestRarityAllowed = normalizeRarity(loaded.highestRarityAllowed);
    delete loaded.nextKillerAddonRarity;
    delete loaded.nextSurvivorItemRarity;
    return loaded;
  } catch { return null; }
}
function clearSave() { localStorage.removeItem(SAVE_KEY); }

function allIds(list) { return list.map(x => x.id); }
function unchecked(all, checked) { return allIds(all).filter(id => !checked.includes(id)); }
function checkedNames(list, checkedIds) { return list.filter(x => checkedIds.includes(x.id)); }
function findName(list, id) { return list.find(x => x.id === id)?.name || id; }
function sample(arr, n) {
  const copy = [...arr];
  const out = [];
  while (copy.length && out.length < n) out.push(copy.splice(Math.floor(Math.random() * copy.length), 1)[0]);
  return out;
}
function addUnique(arr, id) { if (!arr.includes(id)) arr.push(id); }
function removeRandomChecked(arr, amount) {
  const toRemove = sample(arr, Math.min(amount, arr.length));
  return arr.filter(id => !toRemove.includes(id));
}
function removeRandomCheckedWithRemoved(arr, amount) {
  const removed = sample(arr, Math.min(amount, arr.length));
  return { remaining: arr.filter(id => !removed.includes(id)), removed };
}
function normalizeRarity(rarity) {
  if (rarity === 'Any rarity') return RARITY.PINK;
  if (rarity === 'Purple or lower') return RARITY.PURPLE;
  if (rarity === 'Blue or lower') return RARITY.BLUE;
  if (rarity === 'Green or brown only') return RARITY.GREEN;
  return Object.values(RARITY).includes(rarity) ? rarity : RARITY.GREEN;
}
function progressPercent(done, total) { return total ? (done / total) * 100 : 0; }
function percent(done, total) { return total ? `${Math.round((done / total) * 100)}%` : '0%'; }
function tierForPercent(value) {
  let tier = PROGRESS_TIERS[0];
  for (const candidate of PROGRESS_TIERS) {
    if (value >= candidate.min) tier = candidate;
  }
  return tier;
}
function survivorProgressTier() {
  return tierForPercent(progressPercent(state.checkedSurvivorPerks.length, SURVIVOR_PERKS.length));
}
function killerProgressTier() {
  return tierForPercent(progressPercent(state.checkedKillers.length, KILLERS.length));
}
function difficulty() {
  const current = state.settings?.difficulty || DIFFICULTY.NORMAL;
  return SURVIVOR_LOSS_BY_TIER[current] && KILLER_LOSS_BY_TIER[current] ? current : DIFFICULTY.NORMAL;
}
function survivorLossPenalty() {
  const tier = survivorProgressTier();
  return { tier, perks: SURVIVOR_LOSS_BY_TIER[difficulty()][tier.id] };
}
function killerLossPenalty() {
  const tier = killerProgressTier();
  return { tier, ...KILLER_LOSS_BY_TIER[difficulty()][tier.id] };
}
function blankKillerPerksNeeded() {
  return Math.max(0, unchecked(KILLERS, state.checkedKillers).length * 4 - unchecked(KILLER_PERKS, state.checkedKillerPerks).length);
}
function maxBlankKillerPerksThisMatch() {
  return Math.min(4, blankKillerPerksNeeded());
}
function imgTag(src, alt) {
  return `<img src="${src}" alt="${alt}" title="${alt}" onerror="this.style.display='none'">`;
}
function assetPath(type, id) {
  if (type === 'killer') return ASSET_PATHS.killer(id);
  if (type === 'survivorPerk') return ASSET_PATHS.survivorPerk(id);
  if (type === 'killerPerk') return ASSET_PATHS.killerPerk(id);
  return ASSET_PATHS.item(id);
}
function labelFor(type, id) {
  if (type === 'killer') return findName(KILLERS, id);
  if (type === 'survivorPerk') return findName(SURVIVOR_PERKS, id);
  if (type === 'killerPerk') return findName(KILLER_PERKS, id);
  return findName(ITEMS, id);
}
function miniIcon(type, id) {
  if (!id || id === 'SKIP') return `<span class="mini-icon blank-icon" title="Empty perk slot">Empty</span>`;
  const label = labelFor(type, id);
  return `<span class="mini-icon-wrap">${imgTag(assetPath(type, id), label)}</span>`;
}
function iconStrip(items, emptyText = 'None') {
  if (!items?.length) return `<span class="muted">${emptyText}</span>`;
  return `<div class="icon-strip">${items.map(item => miniIcon(item.type, item.id)).join('')}</div>`;
}
function buildDataForCurrentMatch() {
  if (!state.currentBuild) return null;
  if (state.currentBuild.role === ROLE.KILLER) {
    return {
      role: ROLE.KILLER,
      killer: state.currentBuild.killer,
      perks: [...state.currentBuild.perks],
    };
  }
  return {
    role: ROLE.SURVIVOR,
    perks: [...state.currentBuild.perks],
    item: state.currentBuild.item,
  };
}
function draftDataForKiller() {
  const draft = state.currentDraft || {};
  const selectedPerks = (draft.selectedPerks || []).filter(id => id && id !== 'SKIP');
  return {
    role: ROLE.KILLER,
    killerChoices: [...(draft.killerChoices || [])],
    selectedKiller: draft.selectedKiller,
    freeChoice: !!draft.freeChoice,
    perkRows: (draft.rows || []).map(row => [...row]),
    chosenPerks: selectedPerks,
    notChosenPerks: draft.freeChoice ? (draft.freeChoicePerks || []).filter(id => !selectedPerks.includes(id)) : [],
  };
}
function draftDataForSurvivor() {
  const draft = state.currentDraft || {};
  const selectedPerks = (draft.selectedPerks || []).filter(Boolean);
  return {
    role: ROLE.SURVIVOR,
    freeChoice: !!draft.freeChoice,
    perkRows: (draft.rows || []).map(row => [...row]),
    chosenPerks: selectedPerks,
    notChosenPerks: draft.freeChoice ? (draft.freeChoicePerks || []).filter(id => !selectedPerks.includes(id)) : [],
  };
}
function renderBuildIcons(row) {
  const build = row.buildData;
  if (!build) return row.build || '';
  if (build.role === ROLE.KILLER) {
    return iconStrip([
      { type: 'killer', id: build.killer },
      ...(build.perks || []).map(id => ({ type: 'killerPerk', id })),
    ], 'Perkless');
  }
  return iconStrip([
    ...(build.perks || []).map(id => ({ type: 'survivorPerk', id })),
    { type: 'item', id: build.item },
  ]);
}
function renderUncheckedIcons(row) {
  const data = row.uncheckedData;
  if (!data) return '';
  const items = [
    ...(data.killers || []).map(id => ({ type: 'killer', id })),
    ...(data.killerPerks || []).map(id => ({ type: 'killerPerk', id })),
    ...(data.survivorPerks || []).map(id => ({ type: 'survivorPerk', id })),
  ];
  return iconStrip(items, '');
}
function renderDraftDetails(row) {
  const draft = row.draftData;
  if (!draft) return '';
  if (draft.role === ROLE.KILLER) {
    const killerChoices = iconStrip((draft.killerChoices || []).map(id => ({ type: 'killer', id })));
    if (draft.freeChoice) {
      return `<div class="draft-details"><h4>Killer choices</h4>${killerChoices}<h4>Perks chosen</h4>${iconStrip((draft.chosenPerks || []).map(id => ({ type: 'killerPerk', id })))}<h4>Perks not chosen</h4>${iconStrip((draft.notChosenPerks || []).map(id => ({ type: 'killerPerk', id })))}</div>`;
    }
    return `<div class="draft-details"><h4>Killer choices</h4>${killerChoices}<h4>Killer perk draft</h4>${(draft.perkRows || []).map((row, idx) => `<div class="draft-row"><span>Slot ${idx + 1}</span>${iconStrip(row.map(id => ({ type: 'killerPerk', id })))}</div>`).join('')}</div>`;
  }
  if (draft.freeChoice) {
    return `<div class="draft-details"><h4>Perks chosen</h4>${iconStrip((draft.chosenPerks || []).map(id => ({ type: 'survivorPerk', id })))}<h4>Perks not chosen</h4>${iconStrip((draft.notChosenPerks || []).map(id => ({ type: 'survivorPerk', id })))}</div>`;
  }
  return `<div class="draft-details"><h4>Survivor perk draft</h4>${(draft.perkRows || []).map((row, idx) => `<div class="draft-row"><span>Slot ${idx + 1}</span>${iconStrip(row.map(id => ({ type: 'survivorPerk', id })))}</div>`).join('')}</div>`;
}
function iconButton(item, type, selected, disabled = false) {
  const src = assetPath(type, item.id);
  return `<button class="choice-card ${selected ? 'selected' : ''}" data-id="${item.id}" ${disabled ? 'disabled' : ''}>${imgTag(src, item.name)}<span>${item.name}</span></button>`;
}

function render() {
  renderSetup();
  renderProgress();
  renderDecision();
  renderHistory();
  renderLists();
  saveStateIfStarted();
}
function saveStateIfStarted() { if (state?.started) saveState(); }

function renderSetup() {
  const el = $('setupPanel');
  if (state?.started) {
    el.innerHTML = `<h2>Challenge Controls</h2><div class="history-actions"><button id="hardReset" class="danger">Full reset</button></div>`;
    $('hardReset').onclick = () => {
      if (confirm('Delete current campaign and start over?')) { clearSave(); state = null; render(); }
    };
    return;
  }
  el.innerHTML = `
    <h2>Challenge Setup</h2>
    <div class="notice">
      <strong>Starting role</strong>
      <label><input type="radio" name="startRole" value="${ROLE.KILLER}" checked> Killer</label>
      <label><input type="radio" name="startRole" value="${ROLE.SURVIVOR}"> Survivor</label>
    </div>
    <div class="notice">
      <strong>Difficulty</strong>
      <label><input type="radio" name="difficulty" value="${DIFFICULTY.NORMAL}" checked> Normal</label>
      <label><input type="radio" name="difficulty" value="${DIFFICULTY.HARDCORE}"> Hardcore</label>
    </div>
    <details class="setup-details">
      <summary>Loss scaling</summary>
      ${renderLossScalingTable()}
    </details>
    <p class="notice">Loss penalties are based on the current progress tier for each role.</p>
    <button id="startButton" class="primary">Start Challenge</button>`;
  $('startButton').onclick = () => {
    const settings = {
      startRole: document.querySelector('input[name="startRole"]:checked')?.value || ROLE.KILLER,
      difficulty: document.querySelector('input[name="difficulty"]:checked')?.value || DIFFICULTY.NORMAL,
    };
    state = defaultState(settings);
    startInitialTurn();
    render();
  };
}

function renderLossScalingTable() {
  const rows = PROGRESS_TIERS.map(tier => {
    const normalSurvivor = SURVIVOR_LOSS_BY_TIER[DIFFICULTY.NORMAL][tier.id];
    const hardcoreSurvivor = SURVIVOR_LOSS_BY_TIER[DIFFICULTY.HARDCORE][tier.id];
    const normalKiller = KILLER_LOSS_BY_TIER[DIFFICULTY.NORMAL][tier.id];
    const hardcoreKiller = KILLER_LOSS_BY_TIER[DIFFICULTY.HARDCORE][tier.id];
    return `
      <tr>
        <td>${tier.name}</td>
        <td>${normalSurvivor} survivor perks</td>
        <td>${normalKiller.killers} killers, ${normalKiller.perks} killer perks</td>
        <td>${hardcoreSurvivor} survivor perks</td>
        <td>${hardcoreKiller.killers} killers, ${hardcoreKiller.perks} killer perks</td>
      </tr>`;
  }).join('');
  return `
    <table class="loss-table">
      <thead>
        <tr>
          <th>Tier</th>
          <th>Normal survivor loss</th>
          <th>Normal killer loss</th>
          <th>Hardcore survivor loss</th>
          <th>Hardcore killer loss</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
    </table>`;
}

function startInitialTurn() {
  if (state.settings.startRole === ROLE.SURVIVOR) startSurvivorTurn();
  else startKillerTurn();
}

function renderProgress() {
  if (!state?.started) { $('progressArea').innerHTML = '<p class="notice">Start a challenge to see progress.</p>'; return; }
  const survivorChecked = state.checkedSurvivorPerks.length;
  const killerPerkChecked = state.checkedKillerPerks.length;
  const killerChecked = state.checkedKillers.length;
  const blankPerksNeeded = blankKillerPerksNeeded();
  const survivorLoss = survivorLossPenalty();
  const killerLoss = killerLossPenalty();
  const survivorPct = Math.round(progressPercent(survivorChecked, SURVIVOR_PERKS.length));
  const killerPct = Math.round(progressPercent(killerChecked, KILLERS.length));
  $('progressArea').innerHTML = `
    <div class="stat-card progress-card tier-${survivorLoss.tier.id}"><strong>${survivorChecked}/${SURVIVOR_PERKS.length}</strong><span>Survivor perks checked (${percent(survivorChecked, SURVIVOR_PERKS.length)})</span><div class="progress-bar"><div style="width:${survivorPct}%"></div></div></div>
    <div class="stat-card progress-card tier-${killerLoss.tier.id}"><strong>${killerChecked}/${KILLERS.length}</strong><span>Killers checked (${percent(killerChecked, KILLERS.length)})</span><div class="progress-bar"><div style="width:${killerPct}%"></div></div></div>
    <div class="stat-card"><strong>${killerPerkChecked}/${KILLER_PERKS.length}</strong><span>Killer perks checked (${percent(killerPerkChecked, KILLER_PERKS.length)})</span></div>
    <div class="stat-card"><strong>${blankPerksNeeded}</strong><span>Blank killer perk slots still needed</span></div>
    <div class="stat-card"><strong>${state.highestRarityAllowed}</strong><span>Highest rarity allowed</span></div>
    <div class="stat-card"><strong>${difficulty() === DIFFICULTY.HARDCORE ? 'Hardcore' : 'Normal'}</strong><span>Difficulty</span></div>
    <div class="stat-card loss-card tier-${survivorLoss.tier.id}"><strong>${survivorLoss.tier.name}</strong><span>Survivor loss: ${survivorLoss.perks} checked survivor perks become unchecked</span></div>
    <div class="stat-card loss-card tier-${killerLoss.tier.id}"><strong>${killerLoss.tier.name}</strong><span>Killer loss: ${killerLoss.killers} checked killer${killerLoss.killers === 1 ? '' : 's'} and ${killerLoss.perks} checked killer perk${killerLoss.perks === 1 ? '' : 's'} become unchecked</span></div>`;
}

function renderDecision() {
  const area = $('decisionArea');
  if (!state?.started) { $('turnTitle').textContent = 'Current Turn'; area.innerHTML = '<p class="notice">Configure and start the challenge.</p>'; return; }
  if (state.stage === STAGE.KILLER_SELECT) return renderKillerSelect(area);
  if (state.stage === STAGE.KILLER_PERKS) return renderKillerPerks(area);
  if (state.stage === STAGE.KILLER_RESULT) return renderKillerResult(area);
  if (state.stage === STAGE.SURVIVOR_BUILD) return renderSurvivorBuild(area);
  if (state.stage === STAGE.SURVIVOR_RESULT) return renderSurvivorResult(area);
  if (state.stage === STAGE.COMPLETE) {
    $('turnTitle').textContent = 'Challenge Complete';
    area.innerHTML = `
      <div class="result-card">
        <h3>Congratulations!</h3>
        <p>You completed the Dead By Daylight Mastery Challenge.</p>
        <p>Every survivor perk, killer perk, and killer has been checked. The Entity has been thoroughly audited.</p>
      </div>`;
  }
  if (state.stage === STAGE.DEFEAT) {
    $('turnTitle').textContent = 'Challenge Failed';
    area.innerHTML = `
      <div class="result-card">
        <h3>Defeat</h3>
        <p>${state.defeatReason || 'The challenge has ended.'}</p>
        <p>Reset the campaign to start a new run.</p>
      </div>`;
  }
}

function startKillerTurn() {
  if (isKillerComplete()) return startSurvivorTurn();
  const remaining = unchecked(KILLERS, state.checkedKillers);
  const choices = sample(remaining, Math.min(3, remaining.length));
  state.turn = ROLE.KILLER;
  state.stage = STAGE.KILLER_SELECT;
  state.currentDraft = { killerChoices: choices, selectedKiller: null };
  state.currentBuild = null;
}

function renderKillerSelect(area) {
  $('turnTitle').textContent = 'Killer Phase 1: Choose Killer';
  const choices = state.currentDraft.killerChoices.map(id => KILLERS.find(k => k.id === id));
  area.innerHTML = `<p class="notice">Highest rarity allowed: <strong>${state.highestRarityAllowed}</strong>. Addons are not tracked.</p><div class="choice-grid">${choices.map(k => iconButton(k, 'killer', state.currentDraft.selectedKiller === k.id)).join('')}</div>`;
  area.querySelectorAll('button[data-id]').forEach(btn => btn.onclick = () => {
    state.currentDraft.selectedKiller = btn.dataset.id;
    prepareKillerPerkDraft();
    render();
  });
}

function prepareKillerPerkDraft() {
  const remainingPerks = unchecked(KILLER_PERKS, state.checkedKillerPerks);
  const freeChoice = remainingPerks.length < 12;
  let rows = [];
  if (!freeChoice) {
    for (let i = 0; i < 4; i++) rows.push(sample(remainingPerks.filter(id => !rows.flat().includes(id)), 3));
  }
  state.stage = STAGE.KILLER_PERKS;
  state.currentDraft = { ...state.currentDraft, freeChoice, rows, freeChoicePerks: remainingPerks, selectedPerks: [] };
}

function renderKillerPerks(area) {
  $('turnTitle').textContent = 'Killer Phase 2: Choose Perks';
  const remainingPerks = unchecked(KILLER_PERKS, state.checkedKillerPerks);
  const selected = state.currentDraft.selectedPerks;
  const selectedKiller = findName(KILLERS, state.currentDraft.selectedKiller);
  const legalRequired = Math.min(4, remainingPerks.length);
  const maxBlanks = maxBlankKillerPerksThisMatch();
  let html = `<p class="notice">Killer: <strong>${selectedKiller}</strong>. Blank killer perk slots still needed: <strong>${blankKillerPerksNeeded()}</strong>. You may leave up to <strong>${maxBlanks}</strong> perk slot${maxBlanks === 1 ? '' : 's'} empty this match.</p>`;
  if (state.currentDraft.freeChoice) {
    html += `<p class="notice">Choose fewer than 4 perks if you want empty perk slots.</p>`;
    html += `<div class="choice-grid">${remainingPerks.map(id => iconButton(KILLER_PERKS.find(p => p.id === id), 'killerPerk', selected.includes(id))).join('')}</div>`;
  } else {
    state.currentDraft.rows.forEach((row, idx) => {
      html += `<div class="perk-row" data-slot="${idx}"><h3>Perk slot ${idx + 1}</h3><div class="perk-options">`;
      row.forEach(id => {
        const perk = KILLER_PERKS.find(p => p.id === id);
        html += `<button class="choice-card ${selected[idx] === id ? 'selected' : ''}" data-id="${id}" onclick="window.selectKillerPerk(${idx}, '${id}')">${imgTag(ASSET_PATHS.killerPerk(perk.id), perk.name)}<span>${perk.name}</span></button>`;
      });
      html += `<button class="choice-card ${selected[idx] === 'SKIP' ? 'selected' : ''}" data-id="SKIP" onclick="window.selectKillerPerk(${idx}, 'SKIP')">Skip</button></div></div>`;
    });
  }
  html += `<button id="confirmKillerBuild" class="primary">Submit build</button>`;
  area.innerHTML = html;
  if (state.currentDraft.freeChoice) {
    area.querySelectorAll('button[data-id]').forEach(btn => btn.onclick = () => {
      const id = btn.dataset.id;
      if (selected.includes(id)) state.currentDraft.selectedPerks = selected.filter(x => x !== id);
      else if (selected.length < legalRequired) selected.push(id);
      render();
    });
  }
  const confirmBtn = $('confirmKillerBuild');
  if (confirmBtn) {
    confirmBtn.onclick = () => {
      const perks = state.currentDraft.selectedPerks.filter(id => id && id !== 'SKIP');
      const blanks = 4 - perks.length;
      if (blanks > maxBlanks) return alert(`You can only skip ${maxBlanks} killer perk slot${maxBlanks === 1 ? '' : 's'} this match.`);
      state.currentBuild = { role: ROLE.KILLER, killer: state.currentDraft.selectedKiller, perks };
      state.stage = STAGE.KILLER_RESULT;
      render();
    };
  }
}

function renderKillerResult(area) {
  $('turnTitle').textContent = 'Killer Phase 3: Document Result';
  area.innerHTML = `
    <div class="result-card">
      <p>Killer: <strong>${findName(KILLERS, state.currentBuild.killer)}</strong></p>
      <p>Perks: ${state.currentBuild.perks.map(id => `<span class="badge">${findName(KILLER_PERKS, id)}</span>`).join('') || '<span class="badge warn">Perkless</span>'}</p>
      <div class="choice-grid">
        <button data-kills="1" class="choice-card">0-1K</button>
        <button data-kills="2" class="choice-card">2K</button>
        <button data-kills="3" data-result-label="3K with all gens done" class="choice-card">3K with all gens done</button>
        <button data-kills="4" data-result-label="4K or 3K with gens remaining" class="choice-card">4K or 3K with gens remaining</button>
      </div>
    </div>`;
  area.querySelectorAll('button[data-kills]').forEach(btn => btn.onclick = () => submitKillerResult(parseInt(btn.dataset.kills, 10), btn.dataset.resultLabel));
}

function submitKillerResult(kills, resultLabel) {
  const win = kills >= 3;
  const buildData = buildDataForCurrentMatch();
  const draftData = draftDataForKiller();
  let uncheckedData = null;
  if (win) {
    addUnique(state.checkedKillers, state.currentBuild.killer);
    state.currentBuild.perks.forEach(id => addUnique(state.checkedKillerPerks, id));
  } else {
    const penalty = killerLossPenalty();
    const killerRemoval = removeRandomCheckedWithRemoved(state.checkedKillers, penalty.killers);
    const perkRemoval = removeRandomCheckedWithRemoved(state.checkedKillerPerks, penalty.perks);
    state.checkedKillers = killerRemoval.remaining;
    state.checkedKillerPerks = perkRemoval.remaining;
    uncheckedData = { killers: killerRemoval.removed, killerPerks: perkRemoval.removed };
  }
  state.highestRarityAllowed = rarityFromResultCount(kills);
  addHistory({ role: ROLE.KILLER, result: resultLabel || (kills <= 1 ? '0-1K' : `${kills}K`), win, details: findName(KILLERS, state.currentBuild.killer), build: state.currentBuild.perks.map(id => findName(KILLER_PERKS, id)).join(', ') || 'Perkless', buildData, draftData, uncheckedData });
  const flowResult = checkAutoResetOrComplete(ROLE.KILLER, win);
  if (flowResult === 'defeat') return render();
  if (state.stage !== STAGE.COMPLETE) startSurvivorTurn();
  render();
}

function startSurvivorTurn() {
  if (isSurvivorComplete()) return startKillerTurn();
  decrementItemCooldowns();
  prepareSurvivorDraft();
}

function prepareSurvivorDraft() {
  const remaining = unchecked(SURVIVOR_PERKS, state.checkedSurvivorPerks);
  const freeChoice = remaining.length < 12;
  let rows = [];
  if (!freeChoice && remaining.length >= 4) for (let i = 0; i < 4; i++) rows.push(sample(remaining.filter(id => !rows.flat().includes(id)), 3));
  const fillerPerks = remaining.length < 4 ? sample(state.checkedSurvivorPerks, 4 - remaining.length) : [];
  state.turn = ROLE.SURVIVOR;
  state.stage = STAGE.SURVIVOR_BUILD;
  state.currentDraft = { freeChoice, rows, freeChoicePerks: [...remaining, ...fillerPerks], selectedPerks: [], selectedItem: null, fillerPerks };
  state.currentBuild = null;
}

function renderSurvivorBuild(area) {
  $('turnTitle').textContent = 'Survivor Phase 1: Choose Build';
  const remaining = unchecked(SURVIVOR_PERKS, state.checkedSurvivorPerks);
  const selected = state.currentDraft.selectedPerks;
  const fillerPerks = state.currentDraft.fillerPerks || [];
  const survivorChoices = [...remaining, ...fillerPerks];
  let html = `<p class="notice">Highest rarity allowed: <strong>${state.highestRarityAllowed}</strong>. Item type cooldown counts survivor games only.</p>`;
  if (state.currentDraft.freeChoice) {
    html += `<h3>Choose survivor perks</h3><div class="choice-grid">${survivorChoices.map(id => iconButton(SURVIVOR_PERKS.find(p => p.id === id), 'survivorPerk', selected.includes(id))).join('')}</div>`;
    if (fillerPerks.length) html += `<p class="notice">Random checked survivor perks are included above to make a 4-perk build possible.</p>`;
  } else {
    state.currentDraft.rows.forEach((row, idx) => {
      html += `<div class="perk-row" data-slot="${idx}"><h3>Perk slot ${idx + 1}</h3><div class="perk-options">`;
      row.forEach(id => {
        const perk = SURVIVOR_PERKS.find(p => p.id === id);
        html += `<button class="choice-card ${selected[idx] === id ? 'selected' : ''}" data-id="${id}" onclick="window.selectSurvivorPerk(${idx}, '${id}')">${imgTag(ASSET_PATHS.survivorPerk(perk.id), perk.name)}<span>${perk.name}</span></button>`;
      });
      html += `</div></div>`;
    });
  }
  html += `<h3>Choose item type</h3><div class="choice-grid">`;
  ITEMS.forEach(item => {
    const cd = state.itemCooldowns[item.id] || 0;
    const disabled = cd > 0;
    html += iconButton({ ...item, name: disabled ? `${item.name} (${cd})` : item.name }, 'item', state.currentDraft.selectedItem === item.id, disabled);
  });
  html += `</div><button id="confirmSurvivorBuild" class="primary">Submit build</button>`;
  area.innerHTML = html;
  if (state.currentDraft.freeChoice) {
    area.querySelectorAll('button[data-id]').forEach(btn => {
      const id = btn.dataset.id;
      if (ITEMS.some(i => i.id === id)) return;
      btn.onclick = () => {
        if (selected.includes(id)) state.currentDraft.selectedPerks = selected.filter(x => x !== id);
        else if (selected.length < 4) selected.push(id);
        render();
      };
    });
  } else {
    // Use event delegation on the area element itself
    // Remove old listener if it exists
    if (area._survivorPerkListener) {
      area.removeEventListener('click', area._survivorPerkListener);
    }
    
    // Create and attach new listener
    area._survivorPerkListener = (e) => {
      const btn = e.target.closest('button[data-id]');
      if (!btn || btn.id === 'confirmSurvivorBuild') return;
      
      const row = btn.closest('.perk-row');
      if (!row) return;
      
      const slot = parseInt(row.dataset.slot, 10);
      const perkId = btn.dataset.id;
      state.currentDraft.selectedPerks[slot] = perkId;
      render();
    };
    
    area.addEventListener('click', area._survivorPerkListener);
  }
  area.querySelectorAll('button[data-id]').forEach(btn => {
    const id = btn.dataset.id;
    if (ITEMS.some(i => i.id === id) && !btn.disabled) btn.onclick = () => { state.currentDraft.selectedItem = id; render(); };
  });
  const confirmBtn = $('confirmSurvivorBuild');
  if (confirmBtn) {
    confirmBtn.onclick = () => {
      if (!state.currentDraft.selectedItem) return alert('Choose an item type, including No Item if you want no item.');
      let perks = selected.filter(Boolean).slice(0, 4);
      if (perks.length < 4) return alert('Choose 4 perk slots if possible.');
      state.currentBuild = { role: ROLE.SURVIVOR, perks, item: state.currentDraft.selectedItem };
      state.stage = STAGE.SURVIVOR_RESULT;
      render();
    };
  }
}

function renderSurvivorResult(area) {
  $('turnTitle').textContent = 'Survivor Phase 2: Document Result';
  area.innerHTML = `
    <div class="result-card">
      <p>Perks: ${state.currentBuild.perks.map(id => `<span class="badge">${findName(SURVIVOR_PERKS, id)}</span>`).join('')}</p>
      <p>Item: <strong>${findName(ITEMS, state.currentBuild.item)}</strong></p>
      <div class="choice-grid">
        <button id="escapeBtn" class="choice-card">Escape</button>
        <button id="deathBtn" class="choice-card">Death</button>
      </div>
      <h3>Team escapes</h3>
      <div class="choice-grid">
        <button data-team="1" class="choice-card">0-1</button>
        <button data-team="2" class="choice-card">2</button>
        <button data-team="3" class="choice-card">3</button>
        <button data-team="4" class="choice-card">4</button>
      </div>
    </div>`;
  let personal = null;
  $('escapeBtn').onclick = () => { personal = true; $('escapeBtn').classList.add('selected'); $('deathBtn').classList.remove('selected'); };
  $('deathBtn').onclick = () => { personal = false; $('deathBtn').classList.add('selected'); $('escapeBtn').classList.remove('selected'); };
  area.querySelectorAll('button[data-team]').forEach(btn => btn.onclick = () => {
    if (personal === null) return alert('Choose Escape or Death first.');
    submitSurvivorResult(personal, parseInt(btn.dataset.team, 10));
  });
}

function submitSurvivorResult(escaped, teamEscapes) {
  const buildData = buildDataForCurrentMatch();
  const draftData = draftDataForSurvivor();
  let uncheckedData = null;
  if (escaped) state.currentBuild.perks.forEach(id => addUnique(state.checkedSurvivorPerks, id));
  else {
    const penalty = survivorLossPenalty();
    const removal = removeRandomCheckedWithRemoved(state.checkedSurvivorPerks, penalty.perks);
    state.checkedSurvivorPerks = removal.remaining;
    uncheckedData = { survivorPerks: removal.removed };
  }
  const item = ITEMS.find(i => i.id === state.currentBuild.item);
  if (item && !item.noCooldown) state.itemCooldowns[item.id] = 6;
  state.highestRarityAllowed = rarityFromResultCount(teamEscapes);
  addHistory({ role: ROLE.SURVIVOR, result: escaped ? 'Escape' : 'Death', win: escaped, details: `${teamEscapes <= 1 ? '0-1' : teamEscapes} team escapes`, build: `${state.currentBuild.perks.map(id => findName(SURVIVOR_PERKS, id)).join(', ')} / ${findName(ITEMS, state.currentBuild.item)}`, buildData, draftData, uncheckedData });
  const flowResult = checkAutoResetOrComplete(ROLE.SURVIVOR, escaped);
  if (flowResult === 'defeat') return render();
  if (state.stage !== STAGE.COMPLETE) startKillerTurn();
  render();
}

function decrementItemCooldowns() {
  for (const id of Object.keys(state.itemCooldowns)) if (state.itemCooldowns[id] > 0) state.itemCooldowns[id] -= 1;
}

function rarityFromResultCount(count) {
  if (count >= 4) return RARITY.PINK;
  if (count === 3) return RARITY.PURPLE;
  if (count === 2) return RARITY.BLUE;
  return RARITY.GREEN;
}

function isSurvivorComplete() { return state.checkedSurvivorPerks.length >= SURVIVOR_PERKS.length; }
function isKillerComplete() { return state.checkedKillers.length >= KILLERS.length; }
function checkAutoResetOrComplete(lastRole, lastWin) {
  if (lastRole === ROLE.SURVIVOR && !lastWin && state.checkedSurvivorPerks.length === 0) {
    setDefeat('All survivor perks became unchecked.');
    return 'defeat';
  }
  if (lastRole === ROLE.KILLER && !lastWin && state.checkedKillers.length === 0) {
    setDefeat('All killers became unchecked.');
    return 'defeat';
  }
  if (isSurvivorComplete() && isKillerComplete()) { state.stage = STAGE.COMPLETE; return 'complete'; }
  return 'continue';
}
function setDefeat(reason) {
  state.stage = STAGE.DEFEAT;
  state.turn = null;
  state.currentDraft = null;
  state.currentBuild = null;
  state.defeatReason = reason;
  addHistory({ role: 'SYSTEM', result: 'DEFEAT', win: false, details: reason, build: '' });
}
function addHistory(entry) { state.history.unshift({ time: new Date().toLocaleString(), ...entry }); }

function renderHistory() {
  const h = state?.history || [];
  const matchNumbers = new Map();
  h.slice().reverse().filter(row => row.role === ROLE.KILLER || row.role === ROLE.SURVIVOR).forEach((row, idx) => matchNumbers.set(row, idx + 1));
  $('historyArea').innerHTML = h.length ? `<table class="history-table"><thead><tr><th>Match #</th><th>Role</th><th>Result</th><th>Details</th><th>Build</th><th>Unchecked</th><th>Show More</th></tr></thead><tbody>${h.map(row => `<tr><td>${matchNumbers.get(row) || ''}</td><td>${row.role}</td><td>${row.result}</td><td>${row.details || ''}</td><td>${renderBuildIcons(row)}</td><td>${renderUncheckedIcons(row)}</td><td>${row.draftData ? `<details class="history-details"><summary>Show more</summary>${renderDraftDetails(row)}</details>` : ''}</td></tr>`).join('')}</tbody></table>` : '<p class="notice">No games logged yet.</p>';
  const defeated = state?.stage === STAGE.DEFEAT;
  $('undoButton').disabled = defeated;
  $('exportButton').disabled = defeated;
  $('importInput').disabled = defeated;
  if (defeated) return;
  $('undoButton').onclick = () => {
    if (!state?.history?.length) return alert('No games to delete.');
    if (confirm('Delete the last game? This cannot be undone.')) {
      state.history.shift();
      saveState();
      render();
    }
  };
  $('exportButton').onclick = exportSave;
  $('importInput').onchange = importSave;
}

function renderLists() {
  if (!state?.started) { $('listsArea').innerHTML = '<p class="notice">No active challenge.</p>'; return; }
  const blocks = [
    ['Checked Survivor Perks', 'survivorPerk', [...state.checkedSurvivorPerks]],
    ['Unchecked Survivor Perks', 'survivorPerk', unchecked(SURVIVOR_PERKS, state.checkedSurvivorPerks)],
    ['Checked Killers', 'killer', [...state.checkedKillers]],
    ['Unchecked Killers', 'killer', unchecked(KILLERS, state.checkedKillers)],
    ['Checked Killer Perks', 'killerPerk', [...state.checkedKillerPerks]],
    ['Unchecked Killer Perks', 'killerPerk', unchecked(KILLER_PERKS, state.checkedKillerPerks)],
  ];
  $('listsArea').innerHTML = blocks.map(([title, type, ids]) => `<div class="list-card"><h3>${title}</h3><div class="image-list">${ids.map(id => miniIcon(type, id)).join('') || '<span class="muted">None</span>'}</div></div>`).join('');
}

function exportSave() {
  if (!state) return;
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'dbd-dual-role-challenge-save.json'; a.click();
  URL.revokeObjectURL(url);
}
function importSave(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try { state = JSON.parse(reader.result); saveState(); render(); }
    catch { alert('Invalid save file.'); }
  };
  reader.readAsText(file);
}

// Global functions for perk selection via onclick
window.selectKillerPerk = function(slot, perkId) {
  if (perkId === 'SKIP') {
    const selected = [...state.currentDraft.selectedPerks];
    selected[slot] = perkId;
    const skips = selected.filter(id => id === 'SKIP').length;
    const maxBlanks = maxBlankKillerPerksThisMatch();
    if (skips > maxBlanks) {
      alert(`You can only skip ${maxBlanks} killer perk slot${maxBlanks === 1 ? '' : 's'} this match.`);
      return;
    }
  }
  state.currentDraft.selectedPerks[slot] = perkId;
  render();
};

window.selectSurvivorPerk = function(slot, perkId) {
  state.currentDraft.selectedPerks[slot] = perkId;
  render();
};

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => render());
} else {
  render();
}
}
