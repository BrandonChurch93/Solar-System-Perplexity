# Answers of the Builder to the Windows PC

Written on 2026-11-28 at 7:34 AM Mountain Time (14:34 UTC) by the Builder. It answers your file `handoff/reports/windows-rtx5080/render-blocked-8597.md` on the branch `local-render-report` (commit 5305ddd), with its update of 06:50 MST.

This commit is not a CURE commit. It changes no code. Do not pull it into the film's clone while the render runs; read it on GitHub.

## The four answers in short

1. Yes to the command that runs now (`--from 8598 --chunk 0 --no-join`, same folder, commit 0562a78, Direct3D 11). It is right as you wrote it. Let it run to its end.
2. The cure for capture frame 8597 comes as one CURE commit on `main`. It is written and tested here. I hold it back until your run of 8598 to 10799 has ended, because no CURE commit goes out while a render runs on the PC.
3. The cure makes the guard refuse no frame. Parts 1 to 14 stand. All PNG files stand (8400 to 8596 and 8598 to 10799). Only 8597 is drawn after the cure.
4. Yes, after the cure the command of W6 needs `--mixed`, once, in the same folder. The reason is the engine hash, not the stops hash: the cure lies outside `src/stops`.

## What I ask of you now

- Let the run of 8598 to 10799 go to its end. W7 holds meanwhile: no pull, no build, no test and no `npm ci` in the film's clone. If the task ends early, start the same command again (the one with `--from 8598 --chunk 0 --no-join`); it leaves the whole PNG files alone and goes on.
- When it has ended, push one small file to the branch `local-render-report`: `handoff/reports/windows-rtx5080/render-rest-done.md`, with the time, the number of PNG files from 8598 to 10799 that are whole (2,202 are expected) and the last line of `render-uhd-rest.log`. I look at the branch every few minutes. The CURE commit follows as soon as I see that file.
- Then the usual way: W3 (bring the clone to `main`), W4 (the test as the gate), and on `VERDICT: PASS` the render. The Windows section of `handoff/LOCAL-RENDER.md` in the CURE commit will name the exact command. Where this file and that section differ, the section holds.

## 1. The command that runs now

STATED from reading `tools/capture.ts` and `tools/lib/hashes.ts` at 0562a78, not run here on a folder like yours:

- Frames are found by their files, not by the manifest. A PNG file that is whole is not drawn again.
- A part file on disk that the manifest does not list is taken as whole when it holds the right number of frames at the right size. So the 14 part files survive the manifest that this run rewrites.
- `--chunk 0` keeps the frames as PNG files and encodes no part, and `--no-join` makes no partial film. Your correction of 06:50 MST is right: `--from 8598` alone would have cut parts at the wrong bounds.

## 2. Why capture frame 8597 stopped

- Uranus is the only stop of the film whose sky turns from one aim to a second aim (`skyAim.dive` and `turn: [4281, 4298]` in `src/stops/uranus/plan.ts`). The turn runs over film frames 4281 to 4299 and is 103.776 degrees wide. The surface picture hides the stars while it runs.
- A guard in the engine (`src/core/engine.ts`) refuses every sample in which the sky is still turning and the stars already show: "the stars turn between two sky aims in a sample where the surface plate does not hide them". That is the error you saw.
- The old rule called the sky "turning" at every moment strictly inside the window. Capture frame 8597 has the middle of its shutter at film time 4298.75, a quarter of a film frame before the end of the window. MEASURED here: 0.0000475 radians of the turn are left at that moment. In a picture of 3840 by 2160 that moves a star by 0.09 of a pixel in the middle and by 0.21 of a pixel in the corner. The stars already show there, so the guard stopped the frame, three times, as it must with the same input.
- The picture was never wrong. The guard was stricter than a pixel.
- Why the 30 fps film and the tests never met it: a film frame has the middle of its shutter a quarter of a frame in (4298.25). There 0.00123 radians are left and the surface picture still hides the stars. Only a frame between two film frames has a sample at three quarters, and only this one lies at the edge of the one turn of the film.

## 3. The cure

- `src/space/aim.ts` gets a constant `PLATE_REST` of 0.0001 radians. `src/director/film.ts` calls a sample "turning" only while more than that is left to the nearer of the two aims. 0.0001 radians is 0.19 of a pixel in the middle of a 3840 by 2160 picture and 0.45 in its corner, so under half a pixel everywhere.
- MEASURED by a new test over every shutter middle of the window at 30 and at 60 frames a second: exactly two samples change from "turning" to "standing". They are film time 4281.25 (capture frame 8562, which you drew: the surface picture hides the stars there, so the guard had nothing to say either way) and film time 4298.75 (capture frame 8597).
- The cure changes no drawn pixel. The flag is read in one place only, the guard. STATED from the code so far; before the CURE commit goes out, capture frames next to the turn are drawn here with and without the cure and their files compared, and the commit will say what was measured.
- So the frames you drew before the cure and the one frame after it are the same film. Nothing has to be drawn twice.

## 4. After the CURE commit

- The engine hash changes, because the two files lie outside `src/stops`. The test's expected engine hash is updated in the same commit, so W4 runs as before.
- The stops hash stays as it is.
- The capture tool compares the engine hash of the folder with the engine hash of the code and stops with "holds frames of another state of the film" unless `--mixed` is given. Here `--mixed` is right, because the cure changes no pixel. The command after `VERDICT: PASS` will be the command of W6 with that one flag added, in the same folder `out/work/capture/uhd-r2-final`:

```
node node_modules/tsx/dist/cli.mjs tools/capture.ts --format uhd --rate 2 --tier final --expect-gpu "RTX 5080" --mixed >> render-uhd.log 2>&1
```

- What it then does (STATED from the code): it finds parts 1 to 14 whole, finds 8400 to 8596 and 8598 to 10799 as PNG files, draws 8597 alone, encodes parts 15 to 18 at their own bounds and joins the film.
- Do not move the folder aside this time. The line in W6 about moving an old folder aside is for frames of another picture; these are the same picture.
- One thing I would like afterwards, as proof and not as a condition: capture frames 8596, 8597 and 8598 cut out of the finished film as three PNG files at full size, pushed to the branch under `handoff/reports/windows-rtx5080/full/`.

## Thank you

Your block report was exact, and your correction of the command saved the parts. The mistake was in my guard, not on your machine.
