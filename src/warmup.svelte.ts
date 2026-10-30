import {
  BPM_MAX,
  BPM_MIN,
  FAMS,
  famBpm,
  famDef,
  famOff,
  genExercise,
  go,
  met,
  metSetBpm,
  metStop,
  honmoon,
  onNavigate,
  pickOf,
  queueSave,
  shuffle,
  todayKey,
  type Exercise,
  type TempoRec,
  type TempoVerdict,
} from '@greenblacksky/honmoon';

/* ---------------- the warm-up routine ----------------
   A few generated exercises, one family each, with the metronome. After each
   you say how it went, and that moves the family's tempo for next time. */
export interface WarmRun {
  /** the exercises, in order */
  list: { fam: string; ex: Exercise }[];
  /** index of the one being played */
  i: number;
  /** when the run started (ms) */
  t0: number;
  /** how each finished exercise went */
  done: { fam: string; bpm: number; v: TempoVerdict }[];
  /** length of the whole run, set when it ends */
  secs?: number;
}
export const warmup: { current: WarmRun | null } = $state({ current: null });

const DEFAULT_LENGTH = 3;
const MAX_LENGTH = 6;
/** A clean run nudges the family's tempo up this much; too fast drops it this much. */
const STEP_UP_AFTER_CLEAN = 3;
const STEP_DOWN_AFTER_FAST = 4;
const HISTORY_LENGTH = 80;
/** Screens that belong to a run in progress; going anywhere else abandons it. */
const RUN_SCREENS = ['warm', 'warmdone', 'met', 'warmhome'];

export function startWarmup(): void {
  const families = FAMS.filter((family) => !famOff(family.k));
  if (!families.length) {
    return;
  }
  const length = Math.min(honmoon.settings.wlen || DEFAULT_LENGTH, MAX_LENGTH);
  const order = shuffle(families.slice()).slice(0, length);
  // fewer families switched on than exercises asked for: repeat some
  while (order.length < length) {
    order.push(pickOf(families));
  }
  warmup.current = {
    list: order.map((family) => ({ fam: family.k, ex: genExercise(family.k) })),
    i: 0,
    t0: Date.now(),
    done: [],
  };
  metSetBpm(famBpm(warmup.current.list[0].fam));
  go('warm');
}

/** A family's tempo record after one more exercise at the current tempo. */
function updatedTempo(family: string, verdict: TempoVerdict): TempoRec {
  const record: TempoRec = honmoon.tempo[family] || {
    bpm: famDef(family).bpm,
    best: 0,
    n: 0,
    hist: [],
  };
  record.bpm = met.bpm;
  if (verdict === 'clean') {
    record.bpm = Math.min(BPM_MAX, met.bpm + STEP_UP_AFTER_CLEAN);
    record.best = Math.max(record.best || 0, met.bpm);
  } else if (verdict === 'fast') {
    record.bpm = Math.max(BPM_MIN, met.bpm - STEP_DOWN_AFTER_FAST);
  }
  record.n = (record.n || 0) + 1;
  record.hist = (record.hist || [])
    .concat([{ d: todayKey(), bpm: met.bpm, v: verdict }])
    .slice(-HISTORY_LENGTH);
  return record;
}

/** Clean nudges the family up, too fast drops it, sloppy holds. */
export function warmVerdict(verdict: TempoVerdict): void {
  const run = warmup.current;
  if (!run) {
    return;
  }
  const family = run.list[run.i].fam;
  honmoon.tempo[family] = updatedTempo(family, verdict);
  queueSave();
  run.done.push({ fam: family, bpm: met.bpm, v: verdict });
  run.i++;
  if (run.i >= run.list.length) {
    run.secs = Math.round((Date.now() - run.t0) / 1000);
    metStop();
    go('warmdone');
    return;
  }
  metSetBpm(famBpm(run.list[run.i].fam));
}
/** A fresh pattern for the exercise on screen, same family. */
export function regen(): void {
  const run = warmup.current;
  if (!run) {
    return;
  }
  const exercise = run.list[run.i];
  exercise.ex = genExercise(exercise.fam);
}
export function quitWarmup(): void {
  metStop();
  warmup.current = null;
  go('warmhome');
}
onNavigate((_from, to) => {
  if (warmup.current && !RUN_SCREENS.includes(to)) {
    warmup.current = null;
  }
});
