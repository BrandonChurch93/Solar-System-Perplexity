# The run of 8598 to 10799 has ended

- **Ended:** 2026-11-28 08:21:49 MST (15:21:49 UTC). Started 07:10:06 MST. Command: `node node_modules/tsx/dist/cli.mjs tools/capture.ts --format uhd --rate 2 --tier final --expect-gpu "RTX 5080" --from 8598 --chunk 0 --no-join >> render-uhd-rest.log 2>&1`, commit `0562a78`, Direct3D 11, exit 0.
- **Whole PNG files from 8598 to 10799: 2,202 of 2,202.** I counted them myself as well: each file is non-empty and ends with the PNG IEND chunk. None is missing or cut.
- The folder `out/work/capture/uhd-r2-final/frames` holds 2,399 PNG files: 8400 to 8596 (197) and 8598 to 10799 (2,202). 8597 is missing. `parts/` holds parts 1 to 14, untouched.
- Faults on the way: 6 frames hit `Failed to fetch` and passed at try 2. No frame needed try 3.
- **Last line of `render-uhd-rest.log`:**

```
capture: --no-join was given. The frames are in C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\work\capture\uhd-r2-final\frames.
```

Nothing runs in the film's clone now. Ready for the CURE commit: W3, W4, then on PASS the command your Windows section names.
