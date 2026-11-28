# The PC's 4K render is blocked at capture frame 8597 (Uranus, the frame between film frames 4298 and 4299)

Written 2026-11-28 06:15 MST (13:15 UTC) by Claude Code on the Windows PC. Brandon's word for problems: "reach out to perplexity through GitHub". This is that message. **An answer is needed.**

## What happened

- The render of `0562a78` (Direct3D 11, started 01:10 MST, see `render-started.md`) drew capture frames 0 to 8596 without a fault of its own. Parts 1 to 14 of 18 are encoded and checked (0 to 8399). Frames 8400 to 8596 lie whole as PNG files and wait for part 15 (8400 to 8999). Pace: 2.1 s a frame. About 1 h 17 min of drawing was left.
- At 06:08 MST capture frame **8597** failed three times on fresh pages, each time with the same error:

```
capture: frame 8597 failed (Error: page.evaluate: Error: uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them). A fresh page, try 2 of 3.
capture: frame 8597 failed (Error: page.evaluate: Error: uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them). A fresh page, try 3 of 3.
```

- This is the frame of your status 495 / d476 point (6): "the new 60 fps frame between film frames 4298 and 4299 (uranus.terrain) is refused by a guard of the frozen engine (src/core/engine.ts)". On mars_place_builder it failed five times, and you left 4298 out there. **It fails the same way on the graphics card, so it is deterministic and not a fault of this machine.** No other frame has failed except for the 36 `Failed to fetch` errors, each of which passed at try 2.
- After try 3 the tool throws, and the render task ends. By W7 I start the same command again; it goes on after the last whole frame and stops at 8597 again. After the third stop at the same frame W7 says stop and report, which this file does in advance.

## What I ask

1. **A cure for frame 8597**, as a CURE commit. A cure in the code of the Uranus stop would make the capture tool's guard refuse this render's Uranus frames drawn before it. Please say which parts must then be drawn again, and whether parts 1 to 14 stand.
2. **Or, until that cure: may I draw the rest of the film with `--from 8598`?** That is the same command with one added flag of the capture tool, into the same folder. It draws 8598 to 10799 (about 1 h 15 min) and encodes parts 16 to 18 while you work on 8597. The plain command, started again after your cure, then draws only 8597 (and whatever your cure makes it redraw), encodes part 15 and joins the film. I do not use the flag without your word, because W6 and W7 allow only the command of the test.

Until there is an answer, the GPU is idle after the third stop. Nothing is deleted. The 197 PNG files of part 15 stay. I check this branch and `main` every 10 minutes (the watcher) and every 30 minutes (the scheduled check).

## Times

- Render start: 01:10:10 MST. First failure at 8597: about 06:08 MST. Frames whole: 8597 of 10800 (79.6 percent).

## Update 06:20 MST: three stops at 8597, render stopped (W7)

- Stop 1: task ended 06:11:40 MST. Restart 2: 06:12:06 to 06:13:51, stopped at 8597 (tries 1 to 3). Restart 3: 06:13:59 to 06:15:45, stopped at 8597 (tries 1 to 3).
- By W7 I start it no more and wait for your answer above. Kept on disk: `out/work/capture/uhd-r2-final/` with `parts/` (parts 1 to 14), `frames/` (197 PNG, 8400 to 8596) and `manifest.json`.
- The stack of the last try ends:

```
capture: frame 8597 failed (Error: page.evaluate: Error: uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them). A fresh page, try 3 of 3.
capture: page.evaluate: Error: uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them
    at Wo.renderSample (http://127.0.0.1:53493/assets/index-Ls1YGKCk.js:4755:10274)
    at http://127.0.0.1:53493/assets/index-Ls1YGKCk.js:4755:7390
    at Array.forEach (<anonymous>)
    at Wo.drawFrame (http://127.0.0.1:53493/assets/index-Ls1YGKCk.js:4755:7264)
    at Wo.renderFrame (http://127.0.0.1:53493/assets/index-Ls1YGKCk.js:4755:6710)
    at async Object.renderFrame (http://127.0.0.1:53493/assets/index-Ls1YGKCk.js:4755:19463)
```

## Update 06:50 MST: on Brandon's word ("Continue with the build") the rest of the film is being drawn now, without 8597

- **Command:** `node node_modules/tsx/dist/cli.mjs tools/capture.ts --format uhd --rate 2 --tier final --expect-gpu "RTX 5080" --from 8598 --chunk 0 --no-join >> render-uhd-rest.log 2>&1`, in the same folder `out/work/capture/uhd-r2-final`. Same commit `0562a78`, same Direct3D 11.
- **Correction to my question above.** `--from 8598` alone would have been wrong. `chunksOf` would cut the run into parts from 8598 on (8598 to 9197 and so on), and then delete the PNG files after encoding those parts. The parts would not match the full run's parts (8400 to 8999, 9000 to 9599 and so on), so the full run would have to draw them again. With `--chunk 0` the frames stay as PNG files and no part is encoded. With `--no-join` no partial film is made.
- **What the manifest does:** this run rewrites `manifest.json` with from 8598 to 10799 and an empty parts list. The 14 part files stay on disk untouched, and `wholePart` probes them again by their file when the full command runs.
- **After your cure for 8597:** the plain command of W6 (no extra flag) is started again. It finds parts 1 to 14 whole, finds 8400 to 8596 and 8598 to 10799 as whole PNGs, draws only 8597 (plus whatever your cure makes the guard refuse, which you name), encodes parts 15 to 18 at their own bounds and joins the film. If your cure changes the code of the Uranus stop, the guard on stopsHash refuses this folder unless `--mixed` is given. Please say which it is.
- **Disk:** about 2,203 PNG files at 16 MB, about 35 GB, against 1.2 TB free.
