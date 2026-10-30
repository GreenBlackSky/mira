<!--
  Mira: the header with its tabs, and one screen at a time. Which screen
  is showing is just a name in nav.view — go('drill') changes it, and this
  file draws whatever it names.
-->
<script lang="ts">
  import {
    Shell,
    PracticeHome,
    FamilyScreen,
    ScalesScreen,
    DrillScreen,
    SessionDone,
    StatsScreen,
    SetupScreen,
    MetronomeScreen,
    FAMS,
    nav,
    session,
  } from '@greenblacksky/honmoon';
  import { APP_ID, APP_NAME, MDO_ADDS, SETUP, STATS, TABS } from './app';
  import { APP_MARK } from './mark';
  import WarmHome from './screens/WarmHome.svelte';
  import WarmRun from './screens/WarmRun.svelte';
  import WarmDone from './screens/WarmDone.svelte';
  import DropClock from './screens/DropClock.svelte';

  const screen = $derived(nav.view.name);
  const tempoRows = FAMS.map((family) => ({ k: family.k, n: family.n }));
</script>

<Shell appName={APP_NAME} icon={APP_MARK} tabs={TABS}>
  {#if screen === 'drill'}<DrillScreen />
  {:else if screen === 'done' && session.current}<SessionDone />
  {:else if screen === 'fam'}<FamilyScreen fam={nav.view.opt.fam} />
  {:else if screen === 'scales'}<ScalesScreen />
  {:else if screen === 'stats'}
    <StatsScreen
      sections={STATS}
      {tempoRows}
      tempoNote="One bar per warm-up, newest on the right. Green is clean, amber sloppy, red too fast — as you rated it. The only chart here measuring your hands rather than your memory."
      tempoEmpty="Nothing logged yet. Every warm-up records the tempo you held, and this becomes a line you can watch climb."
    />
  {:else if screen === 'setup'}<SetupScreen rows={SETUP} mdoAdds={MDO_ADDS} appId={APP_ID} />
  {:else if screen === 'warmhome'}<WarmHome />
  {:else if screen === 'warm'}<WarmRun />
  {:else if screen === 'warmdone'}<WarmDone />
  {:else if screen === 'met'}<MetronomeScreen />
  {:else if screen === 'drop'}<DropClock />
  {:else}<PracticeHome />
  {/if}
</Shell>
