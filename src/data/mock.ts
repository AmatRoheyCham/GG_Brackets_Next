import gameTactical from "@/assets/game-tactical.jpg";
import gameRoyale from "@/assets/game-royale.jpg";
import gameMoba from "@/assets/game-moba.jpg";
import gameFighter from "@/assets/game-fighter.jpg";
import gameRacing from "@/assets/game-racing.jpg";
import gameFootball from "@/assets/game-football.jpg";

export type TournamentStatus = "live" | "open" | "upcoming" | "completed";

export interface Tournament {
  id: string;
  slug: string;
  name: string;
  game: string;
  format: string;
  status: TournamentStatus;
  prize: string;
  slots: { taken: number; total: number };
  starts: string;
  region: string;
  image: string;
  organizer: string;
  bracketType: "Single Elim" | "Double Elim" | "Round Robin";
}

export const games = [
  { id: "vanguard", name: "VANGUARD OPS", genre: "Tactical 5v5", image: gameTactical.src, players: "84,221" },
  { id: "orbital", name: "ORBITAL DECAY", genre: "Battle Royale", image: gameRoyale.src, players: "62,440" },
  { id: "ascendants", name: "ASCENDANTS", genre: "MOBA", image: gameMoba.src, players: "129,084" },
  { id: "neonfist", name: "NEONFIST", genre: "Fighter 1v1", image: gameFighter.src, players: "18,772" },
  { id: "circuit", name: "CIRCUIT-X", genre: "Racing", image: gameRacing.src, players: "24,510" },
  { id: "sundown", name: "SUNDOWN FC", genre: "Football", image: gameFootball.src, players: "47,332" },
];

export const tournaments: Tournament[] = [
  {
    id: "884a",
    slug: "neon-syndicate-major",
    name: "NEON_SYNDICATE MAJOR",
    game: "VANGUARD OPS",
    format: "5v5 Tactical",
    status: "live",
    prize: "$250,000",
    slots: { taken: 32, total: 32 },
    starts: "LIVE NOW",
    region: "GLOBAL",
    image: gameTactical.src,
    organizer: "NEXUS_OFFICIAL",
    bracketType: "Double Elim",
  },
  {
    id: "992b",
    slug: "orbital-decay-gauntlet",
    name: "ORBITAL DECAY: GAUNTLET",
    game: "ORBITAL DECAY",
    format: "Trios BR",
    status: "open",
    prize: "$100,000",
    slots: { taken: 46, total: 60 },
    starts: "IN 14:22:08",
    region: "NA EAST",
    image: gameRoyale.src,
    organizer: "VOID PROTOCOL",
    bracketType: "Round Robin",
  },
  {
    id: "104c",
    slug: "underground-bounty-rush",
    name: "UNDERGROUND BOUNTY RUSH",
    game: "NEONFIST",
    format: "1v1 Open",
    status: "upcoming",
    prize: "WTA $40K",
    slots: { taken: 88, total: 256 },
    starts: "48:00:00",
    region: "EU WEST",
    image: gameFighter.src,
    organizer: "CABINET_77",
    bracketType: "Single Elim",
  },
  {
    id: "775d",
    slug: "ascendants-prime-cup",
    name: "ASCENDANTS PRIME CUP",
    game: "ASCENDANTS",
    format: "5v5 MOBA",
    status: "open",
    prize: "$500,000",
    slots: { taken: 12, total: 16 },
    starts: "IN 3 DAYS",
    region: "GLOBAL",
    image: gameMoba.src,
    organizer: "NEXUS_OFFICIAL",
    bracketType: "Double Elim",
  },
  {
    id: "551e",
    slug: "circuit-x-velocity-trials",
    name: "CIRCUIT-X VELOCITY TRIALS",
    game: "CIRCUIT-X",
    format: "Time Attack",
    status: "live",
    prize: "$60,000",
    slots: { taken: 24, total: 24 },
    starts: "ROUND 4 OF 6",
    region: "APAC",
    image: gameRacing.src,
    organizer: "CHRONO_LABS",
    bracketType: "Round Robin",
  },
  {
    id: "667f",
    slug: "sundown-fc-invitational",
    name: "SUNDOWN FC INVITATIONAL",
    game: "SUNDOWN FC",
    format: "1v1 Football",
    status: "upcoming",
    prize: "$80,000",
    slots: { taken: 18, total: 32 },
    starts: "IN 7 DAYS",
    region: "SA",
    image: gameFootball.src,
    organizer: "PITCH SYNDICATE",
    bracketType: "Single Elim",
  },
];

export const liveMatches = [
  { id: "m1", teamA: "PHANTOM_8", teamB: "VOID_RUNNERS", scoreA: 13, scoreB: 11, game: "VANGUARD OPS", map: "ARCADIA", time: "12:42 R24" },
  { id: "m2", teamA: "NULL_POINTER", teamB: "GLITCH_KINGS", scoreA: 2, scoreB: 1, game: "ASCENDANTS", map: "CITADEL", time: "38:17" },
  { id: "m3", teamA: "0xNULL_V0ID", teamB: "RYU.exe", scoreA: 2, scoreB: 2, game: "NEONFIST", map: "DOJO_77", time: "RD 5" },
  { id: "m4", teamA: "DRIFTERS", teamB: "APEX_OPS", scoreA: 47, scoreB: 52, game: "CIRCUIT-X", map: "NEO_TOKYO", time: "LAP 14/20" },
];

export const leaderboard = [
  { rank: 1, name: "0xNULL_V0ID", team: "PHANTOM_8", elo: 4288, wins: 412, region: "EU", change: 4 },
  { rank: 2, name: "K1RA.exe", team: "VOID_RUNNERS", elo: 4244, wins: 388, region: "APAC", change: -1 },
  { rank: 3, name: "GH0ST_PROTOCOL", team: "NULL_POINTER", elo: 4212, wins: 401, region: "NA", change: 2 },
  { rank: 4, name: "STATIC_NOISE", team: "GLITCH_KINGS", elo: 4188, wins: 366, region: "EU", change: 0 },
  { rank: 5, name: "AURA.dll", team: "PHANTOM_8", elo: 4144, wins: 354, region: "NA", change: 5 },
  { rank: 6, name: "CIPHER_ROOT", team: "DRIFTERS", elo: 4099, wins: 322, region: "SA", change: -3 },
  { rank: 7, name: "BYTECODE", team: "APEX_OPS", elo: 4055, wins: 311, region: "APAC", change: 1 },
  { rank: 8, name: "QUARANTINE", team: "VOID_RUNNERS", elo: 4022, wins: 298, region: "EU", change: -2 },
  { rank: 9, name: "RUNTIME_ERR", team: "NULL_POINTER", elo: 3998, wins: 289, region: "NA", change: 6 },
  { rank: 10, name: "OVERCLOCK", team: "PHANTOM_8", elo: 3974, wins: 277, region: "APAC", change: 0 },
];

export const playerStats = {
  handle: "OPERATOR_KV",
  rank: 142,
  elo: 2844,
  tier: "DIAMOND III",
  wins: 188,
  losses: 92,
  kd: 1.84,
  earnings: "$12,420",
  region: "NA WEST",
};
