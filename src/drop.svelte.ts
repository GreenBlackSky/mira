import { ac, acIfAny, metClick, onNavigate, rhBpm } from '@greenblacksky/honmoon';

/* ---------------- the drop-out clock ----------------
   The metronome plays for a few bars and then goes silent for a few, and you
   keep the beat yourself. When it comes back in you find out at once whether
   you drifted — which is the only honest test of an internal clock, and the
   thing a metronome running all the time will never tell you. */
export const dropClock = $state({
  on: false,
  done: false,
  bpm: 80,
  onBars: 2,
  offBars: 2,
  cycles: 4,
  /** what the big label says: the click is playing, or it is you */
  sounding: true,
  /** "cycle 2 / 4 · bar 1 · beat 3" */
  where: '—',
});

const BEATS_PER_BAR = 4;
/** Clicks are scheduled this far ahead of the audio clock. */
const LOOKAHEAD_S = 0.16;
const START_DELAY_S = 0.3;
const TICK_MS = 40;
/** How long after the last beat's slot the run counts as finished. */
const END_GRACE_S = 0.15;

let timer: ReturnType<typeof setInterval> | null = null;
/** the next beat to schedule, and when it falls */
let beatIndex = 0;
let nextBeatTime = 0;
let startTime = 0;

const secondsPerBeat = () => 60 / dropClock.bpm;
const barsPerCycle = () => dropClock.onBars + dropClock.offBars;
function totalBeats(): number {
  return dropClock.cycles * barsPerCycle() * BEATS_PER_BAR;
}
/** Whether the click plays on this beat of the run. */
function sounding(beat: number): boolean {
  const bar = Math.floor(beat / BEATS_PER_BAR);
  return bar % barsPerCycle() < dropClock.onBars;
}
function schedule(): void {
  const context = acIfAny();
  if (!context || !dropClock.on) {
    return;
  }
  const horizon = context.currentTime + LOOKAHEAD_S;
  const total = totalBeats();
  while (nextBeatTime < horizon && beatIndex < total) {
    if (sounding(beatIndex)) {
      metClick(nextBeatTime, beatIndex % BEATS_PER_BAR === 0 ? 'accent' : 'beat');
    }
    beatIndex++;
    nextBeatTime += secondsPerBeat();
  }
  const lastBeatTime = nextBeatTime - secondsPerBeat();
  if (beatIndex >= total && context.currentTime > lastBeatTime + END_GRACE_S) {
    dropStop(true);
  }
}
/** Update the labels from where the audio clock is now. */
function paint(): void {
  const context = acIfAny();
  if (!dropClock.on || !context) {
    return;
  }
  const elapsedBeats = Math.floor((context.currentTime - startTime) / secondsPerBeat());
  const beat = Math.max(0, Math.min(totalBeats() - 1, elapsedBeats));
  const bar = Math.floor(beat / BEATS_PER_BAR);
  const cycle = Math.floor(bar / barsPerCycle());
  dropClock.sounding = sounding(beat);
  dropClock.where =
    'cycle ' +
    Math.min(dropClock.cycles, cycle + 1) +
    ' / ' +
    dropClock.cycles +
    ' · bar ' +
    ((bar % barsPerCycle()) + 1) +
    ' · beat ' +
    ((beat % BEATS_PER_BAR) + 1);
}
export function dropStart(): void {
  const context = ac();
  if (!context) {
    return;
  }
  dropClock.on = true;
  beatIndex = 0;
  dropClock.done = false;
  dropClock.bpm = rhBpm();
  nextBeatTime = context.currentTime + START_DELAY_S;
  startTime = nextBeatTime;
  dropClock.sounding = true;
  dropClock.where = '—';
  schedule();
  timer = setInterval(() => {
    schedule();
    paint();
  }, TICK_MS);
}
export function dropStop(finished: boolean): void {
  dropClock.on = false;
  if (timer) {
    clearInterval(timer);
  }
  timer = null;
  dropClock.done = !!finished;
}
onNavigate((_from, to) => {
  if (to !== 'drop' && dropClock.on) {
    dropStop(false);
  }
});
