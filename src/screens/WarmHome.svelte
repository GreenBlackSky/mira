<!-- Warm up: generated exercises with the metronome, the internal-clock test, and the families. -->
<script lang="ts">
  import {
    FAMS,
    IC,
    famOff,
    go,
    honmoon,
    queueSave,
    setSetting,
    toggledIn,
  } from '@greenblacksky/honmoon';
  import { startWarmup } from '../warmup.svelte';

  const LENGTHS = [2, 3, 4, 5];
  const familiesOn = $derived(FAMS.filter((family) => !famOff(family.k)));
  const anyTempoHistory = $derived(
    FAMS.some((family) => honmoon.tempo[family.k] && (honmoon.tempo[family.k].hist || []).length),
  );
  function toggleFam(family: string) {
    const off = toggledIn(honmoon.settings.woff || [], family);
    if (off.length >= FAMS.length) {
      return; // never switch every family off
    }
    honmoon.settings.woff = off;
    queueSave();
  }
</script>

<div class="sec">
  <div class="card sesscard stack">
    <div>
      <div style="font-family:var(--f-disp);font-size:22px;letter-spacing:.02em">Warm up</div>
      <p class="note" style="margin:4px 0 0">
        {honmoon.settings.wlen || 3} generated exercises with the metronome, about five minutes. New patterns
        every time; the tempo you hold is tracked per family.
      </p>
    </div>
    <div class="levels">
      <span class="hint" style="align-self:center">Exercises</span>
      {#each LENGTHS as length (length)}<button
          class="chip sm"
          data-set="wlen"
          data-val={length}
          aria-pressed={+(honmoon.settings.wlen || 3) === length}
          onclick={() => setSetting('wlen', length)}>{length}</button
        >{/each}
    </div>
    <div class="bar">
      <button class="start" id="startwarm" style="width:auto;flex:1" onclick={startWarmup}
        >Start warm-up</button
      >
      <button class="ghost" data-go="met" onclick={() => go('met')}>Metronome</button>
    </div>
    {#if !familiesOn.length}<p class="err">Switch at least one family on.</p>{/if}
  </div>
</div>

<div class="sec">
  <h2>Time, on its own</h2>
  <button class="drill ref" data-go="drop" onclick={() => go('drop')}
    ><span class="ic">{@html IC.wave}</span><span
      ><span class="nm">Internal clock</span><br />
      <span class="sb">The click drops out for a few bars and you hold the tempo yourself.</span
      ></span
    ><span class="mast">→</span></button
  >
</div>

<div class="sec">
  <h2>Families</h2>
  <div class="stack">
    {#each FAMS as family (family.k)}
      {@const tempo = honmoon.tempo[family.k]}
      <div class="scrow" class:on={!famOff(family.k)}>
        <button
          class="chip sm tog"
          data-fam={family.k}
          aria-pressed={!famOff(family.k)}
          onclick={() => toggleFam(family.k)}>{family.n}</button
        >
        <span class="ivs"
          >{tempo && tempo.hist && tempo.hist.length
            ? tempo.bpm + ' bpm' + (tempo.best ? ' · best ' + tempo.best : '')
            : 'not started'}</span
        >
        <p class="note">{family.d}</p>
      </div>
    {/each}
  </div>
</div>
{#if anyTempoHistory}<p class="note">Tempo history for each family is on the Stats tab.</p>{/if}
