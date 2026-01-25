export type AnalyzeResult = {
  core_issue: string;
  signal: string;
  best_next_tool: string;
  why_this_tool: string;
  what_to_do_now?: string;
};

export function parseAnalyzeResult(raw: string): AnalyzeResult {
  const data = JSON.parse(raw);

  return {
    core_issue: data.core_issue ?? "",
    signal: data.signal ?? "",
    best_next_tool: data.best_next_tool ?? "",
    why_this_tool: data.why_this_tool ?? "",
    what_to_do_now: data.what_to_do_now ?? "",
  };
}
