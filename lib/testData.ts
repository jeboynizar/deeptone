import type { IntentEngineResult } from "./intentEngineTypes";

export type DemoMode = "basic" | "flirt" | "toxic" | "ultra";

export const testMessages: Record<DemoMode, string> = {
  basic: `
Jij: Hey, alles goed?
Zij: Ja hoor, beetje druk.
`,

  flirt: `
Jij: Ik vond het gezellig.
Zij: Haha jij was verrassend leuk.
`,

  toxic: `
Jij: Waarom reageer je zo laat?
Zij: Doe niet zo moeilijk.
`,

  ultra: `
Jij: Ik vond het leuk gisteren.
Zij: Je was niet zo irritant als normaal haha.
`
};

export const demoAnalyses: Record<DemoMode, IntentEngineResult> = {
  basic: {
    summary: "Afstandelijk gesprek.",
    emotion: "Laag enthousiasme",
    intention: "Ze houdt het vaag",
    interestChance: 20,
    warmthScore: 20,
    toxicScore: 10,
    redFlags: "Korte antwoorden",
    bestReply: "Laat maar weten als je tijd hebt.",
    reasoning: "Korte antwoorden = lage interesse"
  },
  flirt: {
    summary: "Speels, positief",
    emotion: "Warm",
    intention: "Flirtend",
    interestChance: 75,
    warmthScore: 80,
    toxicScore: 5,
    redFlags: "",
    bestReply: "Dan moet ik je maar vaker verrassen 😉",
    reasoning: "Compliment + plagen = interesse"
  },
  toxic: {
    summary: "Defensief, irritatie",
    emotion: "Negatief",
    intention: "Afstand / irritatie",
    interestChance: 10,
    warmthScore: 10,
    toxicScore: 80,
    redFlags: "Gaslight-achtig gedrag",
    bestReply: "Dit voelt niet chill.",
    reasoning: "Geen verantwoordelijkheid nemen"
  },
  ultra: {
    summary: "Gemixte signalen",
    emotion: "Neerbuigend + speels",
    intention: "Push/pull",
    interestChance: 40,
    warmthScore: 40,
    toxicScore: 50,
    redFlags: "Neerbuigende grapjes",
    bestReply: "Ik kan je humor wel hebben, maar soms is het te veel.",
    reasoning: "Inconsistent gedrag"
  }
};
