<!-- One exercise of the warm-up: the tab, the metronome, and how it went. -->
<script lang="ts">
  import { MetronomePanel, famDef, tabSVG } from '@greenblacksky/honmoon';
  import { warmup, quitWarmup, regen, warmVerdict } from '../warmup.svelte';
  import WarmHome from './WarmHome.svelte';

  const run = $derived(warmup.current);
</script>

{#if !run || run.i >= run.list.length}
  <WarmHome />
{:else}
  {@const exercise = run.list[run.i]}
  {@const family = famDef(exercise.fam)}
  <div class="bar">
    <button class="ghost" id="warmquit" onclick={quitWarmup}>End warm-up</button>
    <span class="tick">{run.i + 1} / {run.list.length}</span><span class="spacer"></span>
    <span class="tick">{family.n}</span>
  </div>
  <div class="prog"><i style="width:{((100 * run.i) / run.list.length).toFixed(1)}%"></i></div>
  <div class="sec">
    <div class="card stack">
      <div>
        <div style="font-family:var(--f-disp);font-size:21px;letter-spacing:.02em">
          {exercise.ex.title}
        </div>
        <p class="note" style="margin:4px 0 0">{exercise.ex.note}</p>
      </div>
      <div class="fbwrap">{@html tabSVG(exercise.ex.steps)}</div>
      <div class="bar">
        <button class="ghost" id="regen" onclick={regen}>Different pattern</button>
        <span class="spacer"></span><span class="tick">{exercise.ex.steps.length} notes</span>
      </div>
    </div>
  </div>
  <div class="sec"><MetronomePanel /></div>
  <div class="sec">
    <h2>How did that go?</h2>
    <div class="keys3">
      <button class="key v-ok" data-verd="clean" onclick={() => warmVerdict('clean')}>Clean</button>
      <button class="key v-mid" data-verd="sloppy" onclick={() => warmVerdict('sloppy')}
        >Sloppy</button
      >
      <button class="key v-no" data-verd="fast" onclick={() => warmVerdict('fast')}>Too fast</button
      >
    </div>
    <p class="note">
      Clean nudges this family up 3 bpm next time. Too fast drops it 4. Sloppy holds where you are —
      that is the honest answer most days.
    </p>
  </div>
{/if}
