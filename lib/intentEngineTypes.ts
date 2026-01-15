export type IntentEngineResult = {
  summary: string;
  emotion: string;
  intention: string;
  interestChance: number;
  warmthScore: number;
  toxicScore: number;
  redFlags: string;
  bestReply: string;
  reasoning: string;
};
