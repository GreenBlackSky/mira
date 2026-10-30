import {
  DEFAULT_GROUPS,
  configureGroups,
  configureRoutes,
  configureStore,
  installDefaultNormalizers,
  load,
  type GroupDef,
  type StatsSection,
  type SetupRow,
  type Tab,
} from '@greenblacksky/honmoon';

/* What Mira is made of: which families of drills it shows, which
   screens it has, and where it keeps your progress. Everything else comes
   from the engine. */

export const APP_ID = 'mira';
export const APP_NAME = 'Mira';

export const GROUPS: GroupDef[] = [
  {
    ...DEFAULT_GROUPS.neck,
    drills: ['fb2en', 'fb2solf', 'en2fb', 'solf2fb', 'en2play', 'solf2play'],
  },
  {
    ...DEFAULT_GROUPS.read,
    sb: 'Getting a written note off the page and onto the neck.',
    need: 'The bass in your hands',
    drills: ['st2play'],
  },
  {
    ...DEFAULT_GROUPS.ear,
    n: 'Intervals',
    sb: 'The distance between two notes, seen and found as a shape on the neck.',
    need: 'Nothing but the screen',
    drills: ['ivsee', 'ivbuild'],
  },
  {
    ...DEFAULT_GROUPS.names,
    n: 'Degrees',
    sb: 'What a note is doing inside a key, found on the neck.',
    drills: ['deg2fb'],
  },
  {
    ...DEFAULT_GROUPS.scale,
    sb: 'Shapes on the neck, the keys they live in, and playing them.',
    drills: ['scbuild', 'scwrong', 'scname', 'scplay'],
  },
];

export const ROUTES = [
  'home',
  'fam',
  'scales',
  'drill',
  'done',
  'stats',
  'setup',
  'warmhome',
  'warm',
  'warmdone',
  'met',
  'drop',
];

export const TABS: Tab[] = [
  {
    id: 'navWarm',
    label: 'Warm&nbsp;up',
    to: 'warmhome',
    views: ['warmhome', 'warm', 'warmdone', 'met', 'drop'],
  },
  {
    id: 'navHome',
    label: 'Practice',
    to: 'home',
    views: ['home', 'fam', 'scales', 'drill', 'done'],
  },
  { id: 'navStats', label: 'Stats', to: 'stats', views: ['stats'] },
  { id: 'navSet', label: 'Setup', to: 'setup', views: ['setup'] },
];

export const STATS: StatsSection[] = [
  'overall',
  'twoweeks',
  'bynote',
  'neck',
  'scales',
  'byscale',
  'weakest',
  'tempo',
  'data',
];
export const SETUP: SetupRow[] = [
  'range',
  'acc',
  'pref',
  'appearance',
  'bass',
  'hints',
  'labels',
  'mdo',
  'sound',
  'mic',
  'how',
];
export const MDO_ADDS =
  'Turning this on adds one drill, under Degrees: a key is given, and you find one of its degrees on the neck — any octave, anywhere it lies. It is how bass lines get talked about, and the thing that lets you play a line in any key without learning it again.';

export function setup(): void {
  configureStore({ key: 'honmoon.mira.v1' });
  configureGroups(GROUPS);
  configureRoutes(ROUTES);
  installDefaultNormalizers();
  load();
}
