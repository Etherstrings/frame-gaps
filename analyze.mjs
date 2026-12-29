// Use original per-frame durations, not FPS averaged over seconds.
export function analyze(input) {
  const {thresholdMs, a, b}=input ?? {};
  const valid = m => Number.isFinite(m) && m>0 && m<=60000;
  if (!valid(thresholdMs)) throw Error('thresholdMs must be positive and at most 60000.');
  function describe(frames) {
    if (!Array.isArray(frames) || !frames.length || frames.length>200000 || !frames.every(valid))
      throw Error('Each series needs 1–200000 frame durations in (0, 60000] ms.');
    let elapsed=0,slow=0,episodes=0,streak=null,longest=null;
    for (const [index,ms] of frames.entries()) {
      if (ms>thresholdMs) {
        slow++;
        if (!streak) {
          episodes++;
          streak={from:index+1,to:index+1,startMs:elapsed,durationMs:0};
        }
        streak.to=index+1;
        streak.durationMs+=ms;
        if (!longest || streak.durationMs>longest.durationMs) longest={...streak};
      } else streak=null;
      elapsed+=ms;
    }
    const sorted=[...frames].sort((x,y)=>x-y);
    return {frames:frames.length,totalMs:elapsed,avgFps:1000*frames.length/elapsed,
      p99Ms:sorted[Math.ceil(.99*frames.length)-1],slow,episodes,longest};
  }
  const A=describe(a), B=describe(b);
  return {thresholdMs, a:A, b:B};
}
