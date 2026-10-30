<!-- The warm-up summary, and where each family's tempo goes next time. -->
<script lang="ts">
  import { Stat, famDef, go, minsSecs, honmoon, startSession } from '@greenblacksky/honmoon';
  import { warmup, startWarmup } from '../warmup.svelte';
  import WarmHome from './WarmHome.svelte';

  const run = $derived(warmup.current);
  const cleanCount = $derived(run ? run.done.filter((done) => done.v === 'clean').length : 0);
  const averageBpm = $derived(
    run
      ? Math.round(run.done.reduce((sum, done) => sum + done.bpm, 0) / Math.max(1, run.done.length))
      : 0,
  );
</script>

{#if !run}
  <WarmHome />
{:else}
  <div class="sec">
    <h2>Warm-up done</h2>
    <Stat
      items={[
        { v: run.done.length, k: 'Exercises' },
        { v: minsSecs(run.secs || 0), k: 'Time' },
        { v: cleanCount, k: 'Clean' },
        { v: averageBpm, k: 'Avg bpm' },
      ]}
    />
  </div>
  <div class="sec">
    <div class="card stack">
      {#each run.done as done, i (i)}
        {@const tempo = honmoon.tempo[done.fam] || {}}
        <div class="setrow">
          <span class="lbl">{famDef(done.fam).n}</span><span class="tick"
            >{done.bpm} bpm · {done.v} → next {tempo.bpm || done.bpm}</span
          >
        </div>
      {/each}
    </div>
  </div>
  <div class="sec">
    <div class="bar">
      <button class="start" id="startsess" style="width:auto" onclick={() => startSession('theory')}
        >Straight into a session</button
      >
      <button class="ghost" id="warmagain" onclick={startWarmup}>Another warm-up</button>
      <span class="spacer"></span><button class="ghost" id="backwarm" onclick={() => go('warmhome')}
        >Done</button
      >
    </div>
  </div>
{/if}
