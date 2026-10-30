<!-- The internal clock: the click drops out and you hold the tempo yourself. -->
<script lang="ts">
  import { go, honmoon, setSetting } from '@greenblacksky/honmoon';
  import { dropClock, dropStart, dropStop } from '../drop.svelte';
  const TEMPOS = [50, 60, 70, 80, 92, 104];
  const SILENT_BARS = [1, 2, 4, 8];
</script>

<div class="sec">
  <div class="bar">
    <button class="ghost" id="backwarm" onclick={() => go('warmhome')}>← Warm up</button><span
      class="spacer"
    ></span><span class="tick">Internal clock</span>
  </div>
</div>
{#if !dropClock.on}
  <div class="sec">
    <div class="card stack">
      <p class="note">
        The click plays for {dropClock.onBars} bars, then disappears for {dropClock.offBars}. Keep
        the beat going out loud or on the strings through the silence. When it returns you will hear
        at once whether you rushed, dragged, or held it.
      </p>
      <div class="setrow">
        <span class="lbl">Tempo</span><span class="levels">
          {#each TEMPOS as tempo (tempo)}<button
              class="chip sm"
              data-set="rtempo"
              data-val={tempo}
              aria-pressed={(honmoon.settings.rtempo || 80) === tempo}
              onclick={() => setSetting('rtempo', tempo)}>{tempo}</button
            >{/each}
        </span>
      </div>
      <div class="setrow">
        <span class="lbl">Bars of silence</span><span class="levels">
          {#each SILENT_BARS as bars (bars)}<button
              class="chip sm"
              data-dropoff={bars}
              aria-pressed={dropClock.offBars === bars}
              onclick={() => {
                dropClock.offBars = bars;
              }}>{bars}</button
            >{/each}
        </span><span class="hint"
          >Two is where most people start to wobble. Eight is a real test.</span
        >
      </div>
    </div>
  </div>
  {#if dropClock.done}<div class="sec">
      <div class="card">
        <p class="note">
          Done. If the click landed exactly where you expected each time it came back, move the
          silence out a notch or the tempo down — slow tempos are harder to hold, not easier.
        </p>
      </div>
    </div>{/if}
  <div class="sec"><button class="start" id="dropgo" onclick={dropStart}>Start</button></div>
{:else}
  <div class="sec">
    <div class="dropbox">
      <div
        class="dropstate"
        class:on={dropClock.sounding}
        class:off={!dropClock.sounding}
        id="dropstate"
      >
        {dropClock.sounding ? 'Click' : 'You'}
      </div>
      <div class="tick" id="dropbar">{dropClock.where}</div>
    </div>
  </div>
  <div class="sec">
    <div class="bar">
      <button class="ghost" id="dropstop" onclick={() => dropStop(false)}>Stop</button>
      <span class="spacer"></span><span class="tick"
        >{dropClock.bpm} bpm · {dropClock.onBars} on, {dropClock.offBars} off</span
      >
    </div>
  </div>
{/if}
