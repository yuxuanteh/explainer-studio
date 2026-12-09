# Changelog

## 2.0.3 (2026-12-09)
- New check, open source notes: `check_script.py` exits 1 with "OPEN SOURCE NOTES" while a note such as TODO, TBC,
  TBD, UNVERIFIED (in capitals) or ❓ is left in `work/references.md` or `script.md`, and `gs_run.py` stops a
  preview or final run on it. Close a note by deleting it or striking it through (`~~…~~`). **If your references
  use one of these marks for something else, reword it.**
- New check, on-screen time: `gs_web.py <EP> hold` (run by `gs_run.py` before the render, as a warning) lists every
  `say()` cue with less than 2 s left in its shot. `say(S, words, at, 'photo')` marks a cue that brings in a
  photo, which is held to 3 s. New file `scripts/saylog.mjs`; rules in visuals.md "On-screen time".
- Scripts no longer crash when their output is piped on a console that is not UTF-8 (a Japanese or Western Windows
  code page printing Chinese or "≈"): `gs_env.py` sets piped output to UTF-8.
- With `[music] mode = "score"`, a piece with no `SCORE`, no `TRACKS` and no `MUSIC` line in its edl.py is silent,
  as the template says. It used to get the mood loops and stings. Write `MUSIC = True` in edl.py to keep them.
- `backup_code.py` also copies `.yaml` / `.yml` files and the launchers `open-review-pages.bat` / `.command`.
- Script rulebook: the "and then" test for the order of the chapters (the link between two chapters is "therefore"
  or a real "but"), and a note to keep the doubt and the cost when the "how do we know" beat tells a discovery
  story.

## 2.0.2 (2026-11-26)
- A double-click launcher for the review page and the editing page: `open-review-pages.bat` (Windows) and
  `open-review-pages.command` (macOS, Linux) in the studio folder. It opens http://localhost:8770 in the browser and
  keeps a window open while the pages run. On Windows it falls back to a plain Python 3.12 when the studio's `.venv`
  does not start outside Claude. Setup offers a desktop shortcut; existing studios get it with the next update.

## 2.0.1 (2026-11-18)
- Subtitle files are named `subtitles.<language>_<COUNTRY>.srt` and `short.<language>_<COUNTRY>.srt`: Facebook accepts
  no other shape (they were `en.srt`, `short-en.srt`). Rename files of videos already made, or run
  `gs_episode.py <EP> srt` again.
- Rules for short covers (visuals.md): the picture that belongs to the short under its question, no presenter on
  a studio short cover, one file for the Shorts thumbnail and the Reels cover.
- The `examples/` folder is removed.

## 2.0.0 (2026-11-18)

The studio pipeline as it runs today, replacing the first public version. Version 0.1.0 stays available as the git
tag `v0.1.0`.

**New**
- Setup checks the computer first (`probe.py`: processor, memory, graphics card, disk, two speed tests) and estimates
  the time of every pipeline step on it.
- Setup explains every part and asks before installing it (`setup_studio.py`): core, fonts, speech recognition (three
  model sizes), animation engine, music fitting, programmed score. Parts can be removed again to free space.
- Automatic first cut (`gs_cut.py`): the last take of every line, cuts placed in silence by loudness, retakes and long
  pauses removed, subtitles timed to the words.
- A voice-cut stop before any animation, with a review page (notes by tapping) and an editing page (cut, put back and
  correct subtitles by ear) at http://localhost:8770, in English or Chinese.
- One gate for every build (`gs_run.py voicecut | preview | final`): all checks in order, one run at a time, time
  limits, logs and timings per step.
- Web animation engine (render(t) pages rendered with the motion-showreel plugin's tools) with one house style for
  the channel; three example styles (Blueprint, Chalkboard, Poster) and a side-by-side comparison (`gs_styles.py`).
- Music is a choice: library tracks or your own, fitted to the cut on bar lines (`gs_tracks.py`); the programmed
  score; or none.
- Intake of a recording session by spoken slate and content (`intake.py`), recording-diff report, batches, standalone
  shorts and news shorts, run sheets.
- A try-it sample (`make_sample.py`).
- Works without the animation engine (`--no-anim`: plain cards, camera without overlays).
- Chinese README.

**Changed**
- The look: a palette per episode → one house style (the old `[palette]` is kept as the CHANNEL look).
- Titles: three options → one. The cut list is no longer written by hand per episode.
- Fonts live in the studio (`web/fonts`), not in the operating system.

**Removed**
- Manim (animation engine of 0.1) and its templates.
- The channel-website skill, the thumbnail tool and the topic-specific extras of 0.1.

**Upgrading from 0.1:** say "set up my studio"; the setup skill backs up the old code, keeps your episodes,
settings and speech model, and asks about each difference (style, music, unfinished episodes).

## 0.1.0 (2026-10-11)
First public version: Manim animation, per-episode palettes, programmed score, hand-made cut lists.
