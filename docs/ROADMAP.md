# Mira (bass) — roadmap

Planned, not built yet. How paths, lessons, videos and drills work in
general is in `../honmoon/docs/ROADMAP.md`.

Mira gets a **Learn** tab: a path of six stages from first steps to
advanced technique. The drills that exist today (the neck, reading,
intervals, degrees, scales, warm-ups, the internal clock) are spread over
the stages.

## The path

**1. First steps**
- the instrument and its parts; standard tuning E A D G; why bass is
  written an octave higher than it sounds
- posture and strap height
- left hand: one finger per fret, fretting just behind the fret, light pressure
- right hand: alternating index and middle fingers
- reading tab
- drills: notes on frets 0–5, quarter and eighth-note rhythms, knowledge questions

**2. Foundations**
- muting: left hand, floating thumb, ending notes on purpose, stopping
  open strings from ringing
- note length
- roots from a chord chart; root–fifth–octave
- keeping time without a click
- drills: the whole neck, fifths and octaves, rhythms with rests

**3. Groove**
- chord tones (1, 3, 5, ♭7); approach notes from above and below
- syncopation, ghost notes, swing and straight feel
- genre feels: rock eighths, Motown (James Jamerson), the reggae one-drop,
  funk sixteenths
- playing ahead of / behind the beat
- drills: degrees on the neck, pentatonic scales; ear: swing or straight?

**4. Techniques I**
- pick playing: alternate picking, downstrokes, palm muting
- hammer-ons, pull-offs, slides, vibrato, bends
- double stops: fifths, tenths
- natural harmonics

**5. Techniques II — slap and more**
- slap: thumb slap, pop, octave patterns, ghost and dead notes,
  left-hand slaps (to hear: Larry Graham, who invented it; Marcus Miller; Flea)
- three-finger plucking, raking, thumb-style playing

**6. Advanced**
- tapping, one- and two-handed (Billy Sheehan, Stu Hamm)
- artificial harmonics and harmonic chords (Jaco Pastorius)
- double thumbing (Victor Wooten)
- walking bass, modes, odd time signatures

Each technique lesson: what it is · how it feels · a step-by-step exercise ·
what to avoid · a timestamped video · examples.

## Exercises

- **Knowledge** for every lesson — e.g. *your open A string rings while you
  play on the D string: which hand should stop it?*
- **Ear**: swing or straight? · ghost note or not? · legato or staccato? ·
  approach from above or below? · slap or fingers? · which of two lines
  locks with this kick pattern?
- **On the neck**: tap the chord tones of G7 · tap the note a half step
  below the next chord's root · build root–fifth–octave from a given root
- **Chord charts**: in this key, what is the root of bar 3?
- **Playing, with the mic**: a root–fifth line over a progression, graded on
  pitch and timing; a note-length / muting check (experimental)

## Lessons (other topics)

- practice and health: tension, warning signs in the hands, practising
  with the metronome, recording yourself
- building a line: common progressions — I–IV–V, I–V–vi–IV, the 12-bar
  blues, ii–V–I — and reading a chord chart

## 5-string bass

A Setup choice: **4 or 5 strings** (5 = a low B below the E: B E A D G).
Everything follows it — the fretboard, tab, the staff range, every drill,
the warm-ups and the scale shapes. A 4-string player sees no change.

- **Progress carries over.** The B string is added after the existing four,
  so every card already earned on G, D, A and E keeps its meaning;
  switching to 5 strings only adds new cards for the B string.
- **On the path:** a short "If you play five strings" lesson available from
  stage 2, plus B-string cards mixed into the neck drills from then on.
- **The lesson:**
  - the low B: five new notes below the open E (B, C, C♯, D, D♯), and
    why it is there
  - muting gets harder — one more string to keep quiet (the floating thumb
    matters more)
  - playing *across* instead of *up*: the same note is on the B string
    five frets higher than on the E, so a line can stay in one position
    instead of shifting
  - reading below the staff: the low B and C sit on ledger lines under the
    bass clef
  - when to use it and when not — low notes need space in a mix
- **Exercises:** find notes on the B string · the same note on B and E
  (E open = B 5th fret) · pick the position that avoids a shift · read
  low ledger-line notes · warm-ups (permutations, string crossing,
  chromatic runs) generated across five strings.
- **Later, maybe:** high-C 5-string (E A D G C) and 6-string (B E A D G C).

## Songs: play along with your own songs

Built on the engine's Songs feature (`../honmoon/docs/ROADMAP.md`). You add
an audio file from your phone; Mira separates the bass, finds its notes
and keeps the song on the phone, to practise with offline.

- **Play along:** with the original bass, without it (the band without
  you), or with it quiet.
- **See the part:** as tab and on the staff, scrolling with the song.
  Strings and frets are chosen to keep the hand in one place where
  possible (the engine already knows every place a note lies on the neck),
  and the 5-string setting adds the low B.
- **Hear it alone:** the bass line by itself, slowed down without changing
  the pitch. Loop a hard bar.
- **Keep time:** a count-in and the metronome over the song, from the tempo
  found.
- **Later:** a score from the mic for notes and timing; turning a bar into
  a drill.
- **Bass lines transcribe better than vocals** (mostly one note at a
  time), but very low notes, slides, ghost notes and slap come out messier.
  The note editor fixes those.

## Placement test

Offered when the path is first opened (optional).

## Code

The readability pass covered `warmup.svelte.ts`, `drop.svelte.ts` and the
screens (exported state is now `warmup.current` and `dropClock`). Deep
refactors that affect Mira are listed in the engine's roadmap
(`../honmoon/docs/ROADMAP.md`, "Code: deep refactors"): the 6/8 playback
bug matters here too, since the drop-out clock and tapping drills use the
same click.

## Google backend

Planned, not started (design in `../honmoon/docs/ROADMAP.md`): this app on
its own Firebase Hosting site as an installable PWA, optional Google
sign-in, and progress synced through Firestore so it follows you between
devices. Without signing in, everything keeps working as now.
