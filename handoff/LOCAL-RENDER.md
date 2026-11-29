# Local render: the 4K 60 fps release of the Solar System Fly-Through

This file is for Claude Code on Brandon's own machine. It holds everything in order. Read it to the end before you run anything.

The release of this film is the 4K film at 60 frames a second, drawn on Brandon's own graphics card. The cloud machines of this project draw in software and need days for it; a graphics card needs hours. The 1080p film at 60 frames a second is the second run, or the fallback when 4K does not work.

## The Windows desktop with the RTX 5080: the run of 2026-11-27 and 28, nobody waiting

This section is the order for Claude Code on Brandon's Windows desktop with the RTX 5080. Where it differs from any other line of this file, this section holds on that machine. The MacBook section after it holds on a MacBook only. Read this section again after every pull, before you run anything.

Brandon's own words to you for this run: "If either backend ends with VERDICT: PASS, that is my go: start the full 4K 60 fps render with that backend and do not wait for me. If neither passes, stop, leave src/ alone, and keep the report on the branch. The Builder will fix the shader and I will tell you to pull." He is away from the machine and reaches you by message only.

What that means in this file:

- The test of A3 is the gate, and it decides alone. `VERDICT: PASS` is the go, and the render starts at once. `VERDICT: LOOK` and `VERDICT: STOP` start no render, whatever their lines say. On this machine you do not turn a LOOK into a go by judging the pictures yourself; that rule of the MacBook section does not hold here.
- No step waits for a person: no "go", no look by Brandon at the pictures, no question to him. Every line of Part A that says "ask Brandon", "tell Brandon", "stop and wait" or "only after go" is replaced by this section.
- You never change `src/`, `public/`, `config/`, `index.html`, `vite.config.ts` or `handoff/`. A fault in the picture goes to the Builder as a report on the branch `local-render-report`. The Builder cures it at the source and puts a commit on `main` whose message starts with the word CURE.
- You pull when Brandon tells you to, or by his watch order if he gave you one (W2).
- A render that is running is never interrupted: not by a line of this file and not by a new commit.
- Only the 4K film is drawn on this run. The 1080p run of A9 is not part of it.

### W1. Keep the PC awake

From now until the log of W8 is pushed the PC must not sleep, and its display stays on. Note the two old values first (the two query lines of A5), then:

```
powershell -NoProfile -Command "powercfg /change standby-timeout-ac 0"
powershell -NoProfile -Command "powercfg /change monitor-timeout-ac 0"
```

Set them back, as A6 says, only when the run has ended for good: after the log of W8 is pushed, or when Brandon tells you to stop.

### W2. The watch

If Brandon gave you the order to check `main` every 10 minutes, each check is these two commands in the film's clone. They change no file of the working tree, so they are safe while a render runs:

```
git fetch origin main
git log --format="%h %s" HEAD..origin/main
```

A line whose message starts with `CURE` is a new cure. The other new commits are the Builder's status notes. They come about every half hour and change nothing in the film; do not pull for them alone.

- A new CURE line and no render running: do W3, then W4.
- A new CURE line while a render runs: do nothing with it. Do not pull, do not test and do not build. The test builds the film's page again, and the running render draws from that page. Note the line and the time, and go on watching. When the render, the finish and the log have ended, pull and read this section again; it will then say whether the finished film stands.

### W3. After a CURE commit: bring the clone to main

Note the old commit first, then put the clone on the newest `main` of GitHub:

```
git rev-parse HEAD
git fetch origin main
git checkout -B main origin/main
git log -1 --format="%H %s"
git status --short
```

- `git checkout -B main origin/main` works from whichever branch the clone is on. Take the newest `main` as a whole, not the CURE commit alone.
- Your report commits are not lost by it as long as they are on the branch `local-render-report` on GitHub. If the clone holds commits of your own that are not on GitHub (a tool fix), write their diff into your report before the checkout. They are not part of `main`, and the test runs without them.
- `git status --short` must show no changed tracked file. Lines that start with `??` are your own logs and do no harm.
- This cure does not change `package-lock.json`, so `npm ci` is not needed. If a later pull changes it (`git diff --name-only <old commit> HEAD -- package-lock.json` prints its name), run `npm ci` once before the test.

### W4. The gate: the test under Direct3D 11

Run the test of A3 as it stands there, with no `--angle` flag. Chrome then draws under Direct3D 11, its own choice on Windows and the backend of your first report:

```
mv capture-check.log "capture-check-$(date +%Y%m%d-%H%M%S).log" 2>/dev/null
node node_modules/tsx/dist/cli.mjs tools/capture-check.ts --expect-gpu "RTX 5080" >> capture-check.log 2>&1
```

- The gate runs under Direct3D 11 alone for now. Under OpenGL and Vulkan this machine draws a strip of false stars at the left edge of Venus (capture frame 2200) and the Sun's fine grain further from the approved film (your report of 2026-11-27). Neither is cured yet, so a test under them cannot pass, and you need not run one. When a later CURE commit opens Vulkan, this paragraph will say so. It is worth having: you measured 3.2 seconds a frame under Vulkan against 6.3 under Direct3D 11.
- `--angle` is an allowed flag of the test and of the render (`--angle d3d11`, `--angle gl`, `--angle vulkan`). The render always gets exactly the flags of the test that passed.
- The test now empties its own draw folders (`out/work/capture-check/preview`, `master` and `uhd`) before it draws. Frames of an earlier test, drawn under another backend or before a cure, can no longer be measured as if they were new. Never pass `--keep-frames` to the test here: with it the verdict cannot be PASS.
- The first test after a cure builds the film's page again, which takes a minute or two. The whole test took you about 8 minutes under Direct3D 11.
- The engine hash is now `05c59870942dd2eb`, and the test expects it. The fourth cure lies in the engine (`src/space/aim.ts` and `src/director/film.ts`), outside the code of the stops. Until that cure the hash was `a455bc02904b0d42`: the first three cures lie in the code of stops (the first in Neptune and Saturn, the second and the third in Neptune alone), and that hash leaves the stops out.

### W5. The verdict is not PASS

Start no render and leave `src/` alone. Push to the branch `local-render-report`, into `handoff/reports/windows-rtx5080/`:

- `REPORT.md` and `report.json` from `out/work/capture-check/`, under names that begin with the first seven characters of the tested commit (`git rev-parse --short=7 HEAD`), for example `1a2b3c4-REPORT.md`.
- The side by side pictures of every frame named under "Verdict", and in any case those of the Neptune frames (preview 9400 and 9401, master 9090, 9480, 9720 and 9916, uhd 9480 and 9916) and of the Sun frames (master 180 and 396, uhd 396), with the same seven characters in front, for example `1a2b3c4-d3d11-master-009480.jpg`. The older pictures on the branch stay.
- The frames of the test themselves as the tool drew them, at full size and unchanged (copy the files, convert nothing). From `out/work/capture-check/master/frames/` the files `009480.png`, `009720.png` and `009916.png`, from `out/work/capture-check/uhd/frames/` the files `009480.png` and `009916.png`, and the frame of every other line named under "Verdict". Put them into `handoff/reports/windows-rtx5080/full/` under names like `1a2b3c4-master-009480.png` and `1a2b3c4-uhd-009916.png`. No file may be larger than 95 MB; a 4K frame has about 10 to 30 MB. The half size side by side pictures cannot show fine grain, and the Builder judges these frames at full size.
- Your findings at the top of `handoff/reports/windows-rtx5080.md`, under a heading with the commit and the time: the graphics name, the table of the frames, what you see in each picture, and the full text under "Verdict".

Then go on with the watch (W2) if you have that order. Without it, tell Brandon in one line that the report is on the branch.

### W6. The verdict is PASS: the render starts at once

After the fourth cure the render is the rest of the film, in the folder that holds the film already. Start it as a background task in the same folder, with `--mixed`, and with the `--angle` flag of the test if the test that passed had one (yours had none):

```
node node_modules/tsx/dist/cli.mjs tools/capture.ts --format uhd --rate 2 --tier final --expect-gpu "RTX 5080" --mixed >> render-uhd.log 2>&1
```

- Why `--mixed`, this once. The fourth cure changed the engine hash, and the `manifest.json` of the folder records the old one. Without the flag the capture tool stops with "holds frames of another state of the film". The flag is right here because the cure changes no drawn pixel (see "What the fourth cure changed"). Do not move the folder aside and remove nothing in it.
- What the command does (STATED from the code, not run here on a folder like yours): it takes parts 1 to 14 as whole, takes the PNG files 8400 to 8596 and 8598 to 10799 as whole, draws every frame that is missing (8597, and any frame your last run left out), encodes parts 15 to 18 at their own bounds and joins the film. Its last line then starts with `capture: the film is`.
- The time. Only what is missing is drawn, so the drawing takes seconds to minutes; the encoding of four parts and the join come on top. For a whole film your own test measured 6.3 seconds a frame in the mean under Direct3D 11 and 37.2 seconds for the slowest frame, and the report of the test lets up to 30 hours pass before it says LOOK.
- If the tool stops and names anything other than a frame it could not draw, move and delete nothing. Push the last 40 lines of `render-uhd.log` to the branch `local-render-report` and go on with the watch (W2).
- A render that starts from nothing (another machine, or after the Builder has said that frames must go) uses the same command without `--mixed`, in an empty folder. If the folder then holds frames from before a cure of a stop, or frames drawn under another backend, the capture tool stops at once and says so. Then move the old folder aside without deleting it (`mv out/work/capture/uhd-r2-final "out/work/capture/uhd-r2-final-old-$(date +%H%M%S)"`) and start again.
- The note. As soon as the render runs, push `handoff/reports/windows-rtx5080/render-started.md` to the branch `local-render-report` (from the second clone of W7): the time, the commit, the graphics name, the flags of the render and the hours the report estimates. Push `REPORT.md`, `report.json` and the pictures of the Neptune and Sun frames with it, named as in W5. The Builder then knows that a render runs and sends no cure into it.

### W7. While the render runs

- If the background task has ended and the last line of `render-uhd.log` does not start with `capture: the film is`, start the same command again. It goes on after the last finished frame. A quiet log is not a stop: ask your shell tool whether the task still runs. Never start a second render beside a running one. If it stops three times at the same frame or with the same error, stop and report on the branch.
- Never run a test, a build (`npm run build`), `npm ci`, a pull or a change of branch in the film's clone while the render runs. Each of them changes files the render reads.
- Reports go to the branch from a second clone, so that the film's clone stays on `main`. Make it once, beside the film's clone: `git clone --depth 1 --branch local-render-report https://github.com/BrandonChurch93/Solar-System-Perplexity.git ../Solar-System-Report`. Copy the files into it, commit there and push the branch. `main` is the Builder's alone; never push to it.
- About every hour read the last lines of `render-uhd.log` and the free disk. If the disk runs full, free space by removing only what this run or its tools made, never a file of Brandon's, and start the same command again.

### W8. The end, without `gh`

When the last line of `render-uhd.log` starts with `capture: the film is`, run the finish of A5 as a background task:

```
node node_modules/tsx/dist/cli.mjs tools/capture-finish.ts >> finish.log 2>&1
```

Its last line must be `FINISH: PASS`. If it names a missing part, start the render command again (it draws only what is missing), then the finish again. If it names wrong frames, stop and report on the branch.

The 4K film is the film Brandon uses as his showcase. His words of 7:58 AM Mountain Time on 2026-11-28: "make sure the 4k 60 is the one that shared with me so I can download and use as the showcase the 1080p is not needed". So the 4K film waits for nothing else:

- The finish writes the 4K film first. It is whole and checked when `finish.log` holds the line `capture-finish: Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4` (the line without the word `writing`), under it the line with its size and the line with its sha256, and no line with `WRONG:` under those. Tell Brandon then, at once and in one short message, that the 4K film is ready, with its full path on this PC and its size. Do not wait for the second film to say so.
- Let the finish run on to `FINISH: PASS` all the same. Its second film (1920 by 1080, from the 4K picture) is no longer needed by Brandon. It costs minutes, and the Builder uses it for the review page.
- If `gh auth status` shows that Brandon has signed in, upload the 4K film first and alone, as a background task, also while the finish still writes the second film:

```
gh release create local-render-4k60 --title "Local render 4K 60 fps" --notes "Drawn on Brandon's machine. See finish-report.json." "out/release/Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4" >> upload.log 2>&1
```

- When that upload and the finish have both ended, add the other five files to the same release:

```
gh release upload local-render-4k60 "out/release/Solar System Fly-Through - Without Prompt 60 fps from the 4K picture - 1920x1080.mp4" out/release/finish-report.json out/work/capture/uhd-r2-final/manifest.json out/work/capture-check/REPORT.md out/work/capture-check/report.json >> upload.log 2>&1
```

- If `gh` answers that the release or the tag exists already, put `-2` behind `local-render-4k60` in both commands.

`gh` is not signed in on this PC, and only Brandon can sign it in, with `gh auth login` in a terminal of his own. So at the end, without `gh`: leave the six files where they are, write their full paths into the log, push the log to the branch, and do not try another way to send the films. The six files:

- `out/release/Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4`
- `out/release/Solar System Fly-Through - Without Prompt 60 fps from the 4K picture - 1920x1080.mp4`
- `out/release/finish-report.json`
- `out/work/capture/uhd-r2-final/manifest.json`
- `out/work/capture-check/REPORT.md`
- `out/work/capture-check/report.json`

If `gh` is still not signed in when the finish has ended, name both ways to Brandon in your message, and either is enough. He runs `gh auth login` in a terminal of his own and tells you to upload; then run the two commands above and add the address of the release to the log. Or he opens `https://github.com/BrandonChurch93/Solar-System-Perplexity/releases/new` in his browser, types the tag `local-render-4k60`, drags the 4K film into the page and publishes it. A file of a release may have up to 2 GB (STATED by GitHub's documentation, not tried here with a file of this size), and the finish keeps the 4K film under that. The Builder fetches the film from the release, checks it and attaches it in Brandon's chat.

The log is `handoff/reports/windows-rtx5080/local-render-log.md` on the branch `local-render-report`. It holds: the commit; the graphics name; the start and end time of the test, the render and the finish, and the hours in all; the seconds per frame; every stop and restart with its reason; the last 40 lines of `render-uhd.log`; the whole of `finish.log`; the full text of `out/release/finish-report.json`; the full paths of the six files with their sizes; the free disk.

Then set sleep and the display timer back to the old values (A6) and tell Brandon in one short message that the film is drawn and where the log is. Delete nothing (A8).

### What the first cure changed (the CURE commit of the late evening of 2026-11-27, Mountain Time), and what only your test can prove

- Neptune, the stepped edge of the day side under Direct3D 11 (preview 9400 and 9401, master 9090). The colour table of the day side was handed to a function as a whole table; it is now read in place. That Direct3D 11 read the handed table wrong is the Builder's theory and not a measurement, because the cloud cannot draw under Direct3D. Your test proves or refutes it.
- Neptune, the black blobs and specks under all three backends (9480, 9720, 9916). The cause is MEASURED in the cloud: a graphics card answers `pow()` of a number under zero with "not a number", and the software drawing of the cloud answers with a number. With the card's answer forced in the cloud, blobs appear where yours are: 95 and 96 percent of your far darker pixels lie inside them. The cure takes the absolute value first, in 24 places of the Neptune code. MEASURED in the cloud on 9480 and 9720: with the cure and the card's answer forced, both frames come out bit for bit as without it.
- Saturn at 4K, single teal pixels on ring strands. Cause and cure are MEASURED in the cloud: 630 faulty pixels in a 4K test frame before, none after. At 1920 by 1080 and below nothing changes.
- The approved picture stays as it is: MEASURED in the cloud, the cured code draws the Neptune frames 9480 and 9720 bit for bit as the approved code does.
- The Sun frames have their own limit in the test. Master 180 and 396 and uhd 396 pass from 30.5 dB and SSIM 0.90 on, where every other frame needs 34 dB and 0.93. You measured 32.57, 31.49 and 31.68 dB there and judged them "same picture". The Builder looked at your pictures and agrees: the same Sun at the same brightness, with only its fine moving grain falling differently on a graphics card. This limit is the Builder's judgement. It is shown to Brandon, who can still say no.
- The capture tool has two new guards. It stops when its folder holds frames drawn before a change to the code of a stop, and when the folder holds frames drawn under another graphics name. Both name `--mixed` as the way around them; do not use it on this run. The run after the fourth cure is the one exception (W6).
- No render had started when this commit was made (your message of 9:50 PM Mountain Time on 2026-11-27). Should frames of a render from before this commit exist all the same, do not continue that render: its Saturn and Neptune frames are faulty and the others are good. Report it on the branch. The Builder then names the parts to draw again, and the finished parts of the other stops are kept.

### What the second cure changed (the CURE commit of the night of 2026-11-27 to 28, Mountain Time), and what only your test can prove

Your test of the first cure (commit `9365ac1`, 10:50 PM Mountain Time) ended with LOOK. It proved the first cure: the stepped edge is gone (master 9090, preview 9400 and 9401), the black blobs are gone, and the Sun frames pass. Five lines stayed under SSIM 0.93, all of them Neptune inside the clouds: master 9480, 9720 and 9916, uhd 9480 and 9916. This commit cures one cause of them.

- Neptune, the fine ripples in the haze at the limb (9480) and their weaker trace in 9720 and 9916. Chrome translates each shader for Direct3D. Where a loop holds a `break` under an `if`, that translation writes every screen derivative inside the loop as zero. One loop of Neptune's cloud shader was of this kind: it adds up the cloud slab, and the function it calls uses a screen derivative to smooth its finest detail. With the derivative at zero the smoothing is off and the detail shows as ripples. The loop now always runs its 8 turns and tests the count inside, without `break` (`src/stops/neptune/deep.ts`, three lines in place of two).
- The cause is MEASURED in the cloud: with the derivative forced to zero in that one place, the software drawing of the cloud shows your ripples. Compared pixel by pixel with your pictures, the ripple pattern agrees with a correlation of 0.83 to 0.89 at 9480, and of 0.93 to 0.94 inside the affected parts of 9720 and 9916.
- That Direct3D keeps the derivative in the new form is the Builder's reading of the translator's source and not a measurement, because the cloud cannot draw under Direct3D. Your test proves or refutes it.
- It was the only loop of this kind: the Builder read the shader text of every program of the Neptune stop as the browser receives it and found no second one.
- The approved picture stays as it is: MEASURED in the cloud, the cured code draws the frames 9480, 9720 and 9916 bit for bit as the code before it.
- The engine hash stays `a455bc02904b0d42`. The code of the Neptune stop has changed, so the capture tool's guard refuses frames of that stop drawn before this commit. No render had started, so nothing is lost.
- The limits of the test are unchanged. No Neptune frame has its own limit.
- What the Builder expects, said openly: the ripples at 9480 go. Master 9720 and master and uhd 9916 will probably stay under SSIM 0.93 all the same, because the ripples hold only a small part of their distance: by the test's own measure the fault costs 0.006 to 0.008 SSIM there, and you measured 0.9209 and 0.8977. The rest is a softer and grainier cloud deck whose cause is not known yet. So expect LOOK once more. Then W5 holds, and the full size frames it now asks for are what the Builder needs to find that cause or to judge it. A third CURE commit follows; keep the watch.

### What the third cure changed (the CURE commit of the early morning of 2026-11-28, Mountain Time), and what only your test can prove

Your test of the second cure (commit `c980c36`, 12:01 AM Mountain Time) ended with LOOK. It proved the second cure: the ripples at the flight in are gone (master 9480 rose from 34.61 dB and SSIM 0.8948 to 38.18 dB and 0.9306, uhd 9480 to 38.91 dB and 0.9424). Three lines stayed under SSIM 0.93: master 9720 (0.9262), master 9916 (0.9051) and uhd 9916 (0.9206). This commit cures their cause.

- The cause. The shaders of the Neptune stop call `asin`, `acos` and `atan`. A graphics card has no instruction for them. Under Direct3D 11 the shader compiler writes each one out as a short polynomial: `asin` and `acos` are off by up to 0.000068 radians, with a step of 0.000135 where the argument crosses 0, and `atan` by up to 0.000012. One function of Neptune's cloud shader (`bandOf` in `src/stops/neptune/deep.ts`) multiplies such an angle by the planet's radius. That makes of the small error a shift of the fine cloud pattern by 1 to 2 pixels at 1080 lines.
- The cause is MEASURED on your own full size frames. The Builder put Direct3D's formulas into the cloud's software drawing by hand. Your frame 9720 agrees with that drawing at 39.41 dB and SSIM 0.9650, and with the unchanged drawing only at 34.23 dB and 0.9282. Your frame 9916 agrees with it at 38.60 dB and 0.9612, and with the unchanged drawing at 35.45 dB and 0.9365. (The cloud's drawings in this comparison are quick ones of the draft tier, so these are not numbers your test prints.)
- The cure. The new file `src/stops/neptune/trig.ts` holds the three functions written out in plain arithmetic (the float kernels of fdlibm, without a branch), so that every machine works the same steps. Each of the six shader materials of the Neptune stop calls `ownTrig` once. On every renderer that is not the software renderer of the cloud, the material's shader texts are then compiled with every call of `asin`, `acos` and `atan` turned to `nepAsin`, `nepAcos` and `nepAtan`.
- How exact they are: MEASURED by the Builder in a browser, as shader code in 32 bit floats, on 2,097,152 points for each function against the exact answers: asin within 0.00000017 radians, acos within 0.00000022, atan within 0.00000028, with no step at 0. For asin and acos that is over 300 times nearer than Direct3D's formulas, for atan about 40 times.
- The approved picture stays as it is, to the last bit. Under the software renderer (its name holds "SwiftShader") the shader texts are not touched at all. MEASURED in the cloud: on two machines the cured code draws frame 9720 with the same bytes as the code before it (one file hash, checked by the Builder on both files). The first of the two machines reports the same for the frames 9480 and 9916.
- What a graphics card will draw, as far as the cloud can measure it: with the name of a graphics card given to the page by hand, the software renderer compiles the new texts without a fault and draws the three frames nearly as before. 9720 differs from the unchanged drawing in 0.51 percent of the pixels by at most 2 levels of 255 (75.8 dB), 9916 in 0.66 percent by at most 1 level (74.7 dB), 9480 in 1.16 percent by at most 3 levels (72.2 dB). All 23 shader texts that the Neptune test frames use compile in a browser, and 9 of them call the three functions. 4 of the 9 are the fragment programs of the Neptune stop that the film draws (the globe, the deep clouds, the ring and Triton). These are the texts the cure changes on a graphics card: in the card's form they compile and hold no built in call any more. The globe and Triton take in one text of the engine's sky that calls the functions (the mapping of a direction to the star map); the cure turns those calls as well, because it works on the whole text of each material. The other 5 of the 9 belong to the engine's sky, stars and dust, which every stop uses. The cure leaves them alone, so they keep the built in calls on every machine; their texts went through the same change only as an extra test of the change itself. (Corrected at 1:40 AM Mountain Time on 2026-11-28. The sentences before said that all 9 hold no built in call any more and that the stop takes in no text of the engine that calls the functions. The first is true of the test and not of the film, the second was wrong. No code changed with this correction.)
- That Direct3D's own compiler takes the new texts, and that your card then draws what the software draws, is not measured, because the cloud cannot draw under Direct3D. Your test proves or refutes it. If a text did not compile on your card, Neptune's frames would fall far under the limits of the test, and the verdict could not be PASS.
- The engine hash stays `a455bc02904b0d42`. The code of the Neptune stop has changed, so the capture tool's guard refuses frames of that stop drawn before this commit. No render had started, so nothing is lost.
- The limits of the test are unchanged. No Neptune frame has its own limit.
- What the Builder expects, said openly: master 9720, which missed the limit by 0.004, should pass. Master and uhd 9916 rise. Whether they rise above SSIM 0.93 is UNKNOWN: that frame was the lowest (0.9051), and the cloud can measure the cost of the formulas only on draft drawings. If the verdict is LOOK once more, W5 holds: push the full size frames, leave `src/` alone and keep the watch.
- Other stops call the three functions too. They passed your test as they are, so this commit leaves them alone. The Sun's two frames with their own limit are being tested in the cloud for the same cause. A cure for them would come as a later CURE commit, and W2 says what to do with such a commit while a render runs.

### After the third cure: the render runs, and what the one line of the test was (written 1:40 AM Mountain Time on 2026-11-28, no code changed)

- Your test of the third cure (commit `0562a78`, 1:01 to 1:10 AM) ended with LOOK and one line: master 9916 at 36.84 dB and SSIM 0.9185. The render of the whole film started at 1:11 AM under Direct3D 11 on Brandon's word. W7 holds while it runs.
- The one line is a fault of the test, not of your card's picture. MEASURED by the Builder at 1:27 AM: the cloud's software renderer drew capture frame 9916 at the film's quality (tier final), and that drawing scores 36.97 dB and SSIM 0.9207 against the same reference frame, so it would fail the line too. Your frame of the third cure agrees with that drawing at 47.15 dB and SSIM 0.9892. The reference frame is a frame of the encoded film, and in this fast flight it holds less fine detail than either drawing.
- So the limit of SSIM 0.93 is too tight for this one frame. Nothing changes while the render runs. The next CURE commit will set this frame's limit from the measurement, and the Builder shows the frames to Brandon so that he can say no.
- The commit that brought this note does not start with CURE. Do not pull it during the render, and do not test because of it.

### What the fourth cure changed (the CURE commit of the morning of 2026-11-28, Mountain Time), and what only your machine can prove

- Capture frame 8597, which your render refused three times with "the stars turn between two sky aims in a sample where the surface plate does not hide them". The cause is MEASURED in the cloud. Uranus is the only stop of the film whose sky turns from one aim to a second one (film frames 4281 to 4299, 103.776 degrees). The guard called the sky "turning" at every moment strictly inside that window. The middle of the shutter of capture frame 8597 lies at film time 4298.75, where 0.0000475 radians of the turn are left: 0.09 of a pixel in the middle of a picture of 3840 by 2160 and 0.21 in its corner. The stars already show there, so the guard stopped a frame whose picture was right.
- The cure. `src/space/aim.ts` has a new constant `PLATE_REST` of 0.0001 radians (0.19 of a pixel in the middle of a picture of 3840 by 2160, 0.45 in its corner), and `src/director/film.ts` calls a sample "turning" only while more than that is left to the nearer of the two aims. A new test walks every shutter middle of the window at 30 and at 60 frames a second: exactly two samples change from "turning" to "standing", film time 4281.25 (capture frame 8562) and film time 4298.75 (capture frame 8597).
- The cure changes no drawn pixel. MEASURED by reading the code: the flag is read in one place, `src/core/engine.ts` line 364, and it feeds only the guard that throws the error (lines 386 and 390). No shader and no camera reads it. So the frames you drew before the cure and the frames after it are one film, and that is why `--mixed` is right in W6.
- MEASURED in the cloud on a drawn frame: the cloud's own film of 1920 by 1080 at 60 frames a second had the same frame open, since it is the same moment of the film. Drawn with the cure it sits evenly between its neighbours: the mean step from frame to frame is 3.46 gray levels into it and 3.43 out of it, and 3.43 and 3.46 for the two steps after it.
- Further draws run in the cloud: capture frames next to the turn, with and without the cure, compared file by file. Their result follows in a note whose commit does not start with CURE. Nothing waits for it.
- The result of those draws (added on 2026-11-28 at 9:51 AM Mountain Time; this note changes no code). MEASURED by the Builder on the drawn files, in the cloud's software renderer at 960 by 540, rate 2, tier final: capture frames 8596 and 8598 drawn without the cure (engine hash `a455bc02904b0d42`) and with it (`05c59870942dd2eb`) are the same files, sha256 `44ebf9d4999e5de33b83deb32a8693c8aec3bac84762468dcc0a3a575eb92b74` and `83d69cd76e28ce2bc927a0fb39a0be9325c1c695fec18cd93922ae4c13e7312d`, pixel difference 0. The cured 8597 (sha256 `443a827d500c8bb2e91703b78cd24d49e191a42fb686974ace3e16e5156c3f42`) lies evenly between them: the mean step is 2.39 gray levels into it and 2.40 out of it, a share of 0.4992. At tier draft the same held for capture frames 8562, 8563, 8590, 8596 and 8598 (five of five files equal; STATED by the agent that drew them, the three cured files measured by the Builder), and 8597 without the cure ended with the guard's error after three tries. The second set of draws is back (added on 2026-11-28 at 5:42 PM Mountain Time; this note changes no code). MEASURED by the Builder on the drawn files, in the cloud's software renderer at the film's size of 1920 by 1080, rate 2, tier final: capture frames 8596 and 8598 drawn without the cure and with it are the same files, sha256 `af2ec597040cba4e3f2e21f988b12647d8793da0960096e36237b27119021a93` and `9e953f043c7dabf2e5ee7ce0401f2f4233fccbe36b06089ac7969cd254ef2530`, and the cured 8597 (sha256 `123fdd12dd0c5dfebe9321a3e6ee93dd0c0010fcfe29f1dbb3b19e58982a0cc6`) lies evenly between them: the mean step is 2.67 gray levels into it and 2.68 out of it, a share of 0.4994. STATED by the agent that drew them: the run without the cure carried the engine hash `a455bc02904b0d42` and the run with it `05c59870942dd2eb`. Nothing waits for this note.
- The engine hash changed from `a455bc02904b0d42` to `05c59870942dd2eb`, because the two files lie outside the code of the stops. `handoff/local-render/facts.json` carries the new hash, so the test (W4) and the finish (W8) expect it. The hash of the stops did not change.
- The one line of your last test has its own limit now, as announced above. Master 9916 passes from SSIM 0.91 on; its 34 dB hold as before. You measured 36.84 dB and SSIM 0.9185 there, and the cloud's own drawing at the film's quality scores 36.97 dB and 0.9207 against the same reference. Before the third cure you measured 0.9051, which this limit still refuses. The uhd line of the same frame keeps the general limit: you measured 0.9330 there, and your numbers repeat from test to test (MEASURED on your reports of the second and the third cure: of the 35 lines that the third cure did not touch, 31 are equal to six decimals and 4 differ by less than 0.00001 dB). This limit is the Builder's judgement. Brandon has the pictures, and he can say no.
- What only your machine can prove: that the test ends with `VERDICT: PASS` under Direct3D 11 with these changes, and that 8597 draws. As proof and not as a condition, the Builder asks for capture frames 8596, 8597 and 8598 cut out of the joined film as three PNG files at full size, pushed to `handoff/reports/windows-rtx5080/full/`.
- What happens next is W3, W4 and W6 as they stand above: bring the clone to `main`, run the test, and on `VERDICT: PASS` start the command of W6 with `--mixed` in the same folder. Then W8, where the 4K film goes to Brandon first.

### The Sun's fine grain: what the cloud found, and a trial change that is not on main (added on 2026-11-28 at 11:40 AM Mountain Time; this note changes no code and asks nothing of you)

- What stands. The Sun's frames keep their own limit in the test: master 180 and 396 and uhd 396 pass from 30.5 dB and SSIM 0.90 on. The 4K film was finished with it. Nothing here asks for a new test or a new render. Whether the limit stays is Brandon's to say; the Builder names it again in the final hand-over.
- MEASURED by the Builder at capture frame 180 under Direct3D 11, on half size pictures: the cloud's own single drawing scores 33.28 dB against the approved film, your frame scores 33.10 dB against it, and the two score 32.24 dB against each other. So at this frame your machine is as near the approved film as the cloud's own drawing is.
- STATED by a cloud machine, not checked by the Builder: the Sun's grain hangs on the last bit of a few products in its cell hashes. A factor of 1.00000012 on the argument of the hash of the convection cells (`cvH3` in `src/stops/sun/convect.ts`) moves 1,018,513 pixels of capture frame 180 at the draft tier (22.48 dB against the plain drawing); the same factor in the lattice hash of `src/terrain/relief.ts` moves 951,527 pixels (30.22 dB). A graphics card's compiler may fuse a multiply and the add after it into one step, which rounds differently from the software renderer. Whether your card does that in these lines is UNKNOWN.
- The trial change, kept as a file and applied nowhere: `handoff/sun-grain/cureC.diff` (10,470 bytes, 8 files: a new `src/core/barrier.ts`, `src/space/farsun/shader.ts`, five files under `src/stops/sun/` and `src/terrain/relief.ts`). It passes each product of those hashes through an exclusive or with a uniform that nothing sets, so the value comes out unchanged and no compiler can fuse the product into the sum after it. It applies to `main` at `3ddc505` without offsets (STATED by the machine that drew with it).
- MEASURED by the Builder on the drawn files, in the cloud's software renderer: with the change, film frame 90 (capture frame 180) at the final tier in 1920 by 1080 is the same file as the kept frame of the approved film, byte for byte (sha256 begins `9d4c24e9e46382bc`, 4,835,029 bytes). At the draft tier, capture frame 180 drawn with and without the change is the same file as well. STATED by the machine: the same holds at the draft tier for capture frames 0, 396 and 660. So in software the change moves no pixel of the frames that were drawn.
- UNKNOWN, and only a graphics card can show it: whether a card keeps the barrier, and whether the Sun's grain on your machine comes nearer the approved film with it.
- A look of one minute, optional: `handoff/sun-grain/cure-probe.html`. Opened in Chrome (in cmd, in that folder: `start chrome "%CD%\cure-probe.html"`) it prints the name of the renderer and four lines "cvH3 cure against plain, set a: cells 65536, unequal N". It computes the plain hash and the changed hash on the card and counts the cells whose bits differ. MEASURED by the Builder in the cloud's software renderer: all four counts are 0. On a card, 0 says the card computes both alike, so the change would do nothing there; a count above 0 says the card treats the plain hash differently, and the change would be worth a test. Either number is information, not a failure.
- What would follow if Brandon does not accept the Sun's own limit is the Builder's to work out then: more frames drawn in the cloud with the change, a commit that starts with CURE, your test, and a new drawing of the frames the change touches. Until he says so, nothing changes.

## The MacBook Pro run: the whole film, nobody waiting

This section is the order for a run on the MacBook Pro, written for the evening of 2026-11-27 (Mountain Time). On a MacBook, where it differs from a line further down, this section holds.

Brandon's own words for this run: he is on his MacBook Pro, not the Windows desktop, and he is away for many hours. "Do not stop after the short test and do not wait for me: this message is my go for the full 4K 60 fps render. If a check fails, fix it yourself and keep going, and only give up if the frames come out wrong. Keep the Mac awake until it is done. When it finishes, publish the result the way the file says and write a short log of what you did and how long it took."

What that means in this file:

- The machine is the MacBook Pro with the M4 Pro. Do Part B. Part B names only the differences, so read Part A with it.
- The go for the full render is given. No step waits for a person: no "go", no look by Brandon at the test pictures, no question to him. Every line further down that says "stop and wait", "ask Brandon", "tell Brandon" or "only after go" is replaced by the rules of this section. You look at the test pictures yourself.
- The short test still runs first. It takes minutes, and it is the one check that keeps a wrong film from being drawn for hours.
- Fix what fails yourself and go on; the rules for that are below. Give up only when the frames come out wrong or cannot be drawn on the Mac's graphics chip.
- The Mac stays awake from the first command to the end of the upload.
- At the end: the release `local-render-4k60-mac` and a short log.

### The commands of this run, in order

Tools and clone first, as Part B and A2 say (the repo is public, the clone needs no sign in), then `npm ci`. All commands run in the clone. Each long command is a background task with its own log, as the Rules say. Wait for each to end before you start the next.

Before the first long command, keep the Mac awake between the commands too. Start this as a background task of its own and end it with `killall caffeinate` after the log is written:

```
caffeinate -dis -t 259200
```

The Mac must be on power with its lid open. `pmset -g batt` shows whether it is on power; write the answer into the log. If it is on battery, go on all the same and say so in the log.

1. The test (minutes):

```
caffeinate -dis node node_modules/tsx/dist/cli.mjs tools/capture-check.ts --expect-gpu "Apple" --ignore-limits >> capture-check.log 2>&1
```

2. Read the verdict by the rules below and go straight on. The render (hours), then the finish:

```
caffeinate -dis node node_modules/tsx/dist/cli.mjs tools/capture.ts --format uhd --rate 2 --tier final --expect-gpu "Apple" --ignore-limits >> render-uhd.log 2>&1
caffeinate -dis node node_modules/tsx/dist/cli.mjs tools/capture-finish.ts >> finish.log 2>&1
```

The last line of `finish.log` must be `FINISH: PASS`.

3. The upload:

```
caffeinate -dis gh release create local-render-4k60-mac --title "Local render 4K 60 fps (MacBook Pro)" --notes "Drawn on Brandon's MacBook Pro. See finish-report.json." "out/release/Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4" "out/release/Solar System Fly-Through - Without Prompt 60 fps from the 4K picture - 1920x1080.mp4" out/release/finish-report.json out/work/capture/uhd-r2-final/manifest.json out/work/capture-check/REPORT.md out/work/capture-check/report.json >> upload.log 2>&1
```

4. The log (below).

### Why `--ignore-limits` is in these commands, and its one condition

The capture tool compares the graphics limits of the machine with a list of needs and stops when one is too small. One need is a point size of 1,000 pixels (`config/showcase.json`, `smooth.machine.pointSize`), and Apple graphics is stated at 511. That need is a stated safety number, not a measured one. The points this film draws are the stars, at most 16 reference pixels, and the far bodies, 30 reference pixels, each times the size factor of the frame: about 60 pixels at 4K (read in `src/space/sky.ts`, `src/bodies/farpoint.ts` and `src/bodies/standin.ts`). So the Builder allows `--ignore-limits` on the Mac, for this one line only:

```
its largest point is N pixels and the film needs 1000
```

The condition: after the test, `out/work/capture-check/REPORT.md` holds a line with the words "the machine is under the film's needs and --ignore-limits let it pass", followed by the needs that are not met.

- The point line is the only need named there: go on. This line makes the verdict LOOK, so LOOK is the expected verdict on the Mac.
- Another need stands there as well (texture, render buffer, viewport, samples, texture units, vertex attributes, a lacking extension): give up. Such a machine draws another film.
- The line is not there at all: the Mac meets every need. Go on; the flag does nothing then.

### The verdict, without a person

`VERDICT: PASS`: go on.

`VERDICT: LOOK`: read every line under "Verdict" in the report. Go on when each of them is one of these:

- The `--ignore-limits` line with the point size only (above).
- A frame "differs from the approved picture more than an encode explains". Open the side by side picture of that frame in `out/work/capture-check/side` and judge it yourself. Go on when it is the same picture: the same body at the same place and size, the same sky, the same rings, the same colours, with differences only in fine grain, in the brightness of single stars or in the smoothness of edges. Give up when a body, the sky or the rings are missing, shifted, black or garbled, or the colours are plainly other.
- The hours of the full run are above the mark. Go on: Brandon has said the hours cost him nothing.
- The disk has less free than the report wants. Go on when `df -h ~` shows 60 GB free or more (the peak of the 4K run is stated at 25 to 50 GB). With less, free space first, but only by removing what this run or its tools made (`brew cleanup`, `npm cache clean --force`, older `out/work` folders of an older clone of this repo). Never delete a file of Brandon's. With under 60 GB free after that, give up.
- Any other LOOK line: read it, and go on unless it says that frames are wrong.

`VERDICT: STOP`: read the lines, fix what is the machine's, and run the test again, as often as it takes:

- Node older than 20, ffmpeg missing or without libx264 or libvpx-vp9, Chrome missing: install them (`brew install node ffmpeg`, `brew install --cask google-chrome`), open a new shell, test again.
- Tracked files differ, the engine hash differs, a handoff file is missing or has another sha256: make a fresh clone in a new folder with the clone command of A2, `npm ci`, and test again there.
- The capture tool stopped in a draw test: its own last lines say why. A browser that did not start, a timeout or a network error: start the test again. After three tries with the same error see "Fixing a tool" below.

Give up, without a render, when one of these still stands after your fixes:

- The graphics name does not hold "Apple", or it names a software renderer. The film would then be drawn without the graphics chip, for weeks, and would differ.
- A frame "is another picture than the approved one" and your own look at the side by side picture agrees.
- A frame cannot be compared or is not written, three tries in a row.

"Give up" means: start no render, write the log with the full report and your reasons, leave everything on the disk, and end. Do not wait for an answer.

### Without brew, without a password

Nothing in this run may wait for Brandon's password. If `brew` is missing or an install asks for a password:

- Node: the official tar file from https://nodejs.org unpacked in the home folder, with its `bin` folder put first in the PATH of your shell.
- ffmpeg and ffprobe: a full static build for the Mac unpacked in a folder of your own and put in the PATH. The test proves that it has libx264 and libvpx-vp9.
- Chrome: `npx @puppeteer/browsers install chrome@stable`, then pass `--browser "<full path of the Chrome program>"` to the test and to the render. This flag is allowed for that.
- `gh`: not needed before the upload. Without it, see "The upload and the log".

### Fixing a tool

If a tool of this repo fails on the Mac for a reason of the machine (a path, a program name, a permission, a browser flag) and nothing outside the repo cures it, you may change files in `tools/` only, as little as possible. Then commit the change in the clone (`git -c user.name=local -c user.email=local@local commit -am "local tool fix"`, no push) so that the clean clone check of the test passes, run the test again, and copy the diff into the log.

Never change `src/`, `public/`, `config/`, `index.html`, `vite.config.ts` or `handoff/`. These are the film and its proof; the tools check them by hash, and a changed film is a wrong film. Never change the frame size, the rate, the tier, the samples or the frame numbers of the run.

### During the render

- A stopped render continues where it stopped when the same command is started again. If the task ends before the film is whole (the browser crashed, the shell was lost, the disk was full), start the same command again. Do not start from zero and do not change a flag.
- Every hour: `df -h ~` and the last lines of `render-uhd.log`. Under 15 GB free: end the task, free space as written above, start the same command again.
- If `finish.log` does not end with `FINISH: PASS`: read what it names, cure it (a missing part: start the render command again, it draws only what is missing; a missing tool: install it), and run the finish again. Give up on it only when it names wrong frames.

### The upload and the log

- If `gh` is missing or not signed in, do not wait. Leave the files where they are and write their full paths into the log; Brandon uploads when he is back.
- If `gh` answers that the release or the tag exists already: put `-2` behind `local-render-4k60-mac` and start the upload again.
- The log is the file `out/release/local-render-log.md` in the clone. It holds: the machine (`sw_vers`, the chip, the memory, the graphics name from the report, power or battery); the start and end time of the test, the render, the finish and the upload, and the hours in all; the verdict of the test with every LOOK and STOP line and what you did about each; every fix, with the diff for a tool fix; the seconds per frame; the last line of `finish.log`; and the address of the release or, without an upload, the full paths of the files.
- When the upload worked, add the log to the release: `gh release upload local-render-4k60-mac out/release/local-render-log.md`. Then end the keep awake task with `killall caffeinate`.
- Your last message to Brandon is the log, in short.

## Who you are working with

Another agent, the Builder, leads this project from a cloud chat and cannot see this machine. Brandon sits at this machine, except on the runs of the two sections at the top (the Windows desktop and the MacBook Pro), where he is away and nothing waits for him. Work on your own and ask Brandon only for a password, a sign in, a system permission prompt, the word "go" where this file says so, or another thing that this file names as his to do.

## Rules

- Do not edit any file in this repo. Do not fix code or shader errors yourself. Copy the full error text into your report; the Builder fixes it at the source.
- Do not commit and do not push. The only thing you upload is the release in step 3. On the Windows run the reports and the log go to the branch `local-render-report`, as its section says; `main` is never pushed.
- Run only the commands in this file, with the flags written here. Do not try other flags. On the MacBook run the fixes named in its section are allowed as well. On the Windows run the flags of its section hold.
- Some commands here run longer than a shell tool waits: the test (minutes), the render (hours), the finish and the upload (up to an hour each). Start each of them as a background task of your shell tool (in Claude Code: the Bash tool with `run_in_background`). On Windows start them in Git Bash (the Bash tool), not in PowerShell: Windows PowerShell writes such a log in another encoding, and the reads of its last line then go wrong. Each of these commands writes its output to a log file in the repo folder. Read the last lines of that log every few minutes: `tail -n 5 render-uhd.log` (in PowerShell `Get-Content render-uhd.log -Tail 5`). Between two reads wait with `sleep 300` as a foreground command; set the time limit of that one command to ten minutes, and if your tool cannot do that, use `sleep 100`. Never wait on a long command itself in the foreground, and never end one because it is quiet. Do not end your turn while a background task runs: go on reading until it has ended. If you are started again later, read the logs first and ask your shell tool which tasks still run.
- The clone must hold the whole tree of the newest commit of `main`. No sparse checkout and no filter; the tools read files from many folders (for example `references/`) and stop when one is missing. A plain `git clone --depth 1` of the repo is right: the repo's `.gitattributes` switches line ending changes off.
- The whole film is drawn on one machine. Frames from this machine are never mixed with frames from another machine or from the cloud.
- Step 2 (the render) starts only after step 1 (the test) has ended with the verdict PASS and Brandon has looked at the test pictures and said "go". With the verdict LOOK or STOP you stop, and Brandon takes the report to the Builder. This holds for every render in this file; the one exception is written in A9. A stop in the 4K test is not by itself a go for the 1080p run. On the MacBook run the go is given in advance, and the verdict is handled by the rules written in its section. On the Windows run the verdict PASS is the go, as its section says, and no other verdict is.
- Nothing here changes the picture, the cut, the sound or the subtitles. They are approved. The tools only draw the approved film at more frames and more pixels.
- On the Windows desktop do the Windows section at the top, with Part A for the steps it names. On the MacBook do the MacBook section, with Part B. The run of 2026-11-27 and 28 is on the Windows desktop; do not wait for the other machine and do not ask about it.

## What the run makes

Step 2 leaves these files in `out/release/`:

| File | What it is |
|---|---|
| `Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4` | The release: 3840 by 2160, 60 frames a second, 3:00, with the approved sound and subtitles |
| `Solar System Fly-Through - Without Prompt 60 fps from the 4K picture - 1920x1080.mp4` | The same film made smaller, for the review page |
| `finish-report.json` | The measured values of both films |

## Part A: the Windows desktop with the RTX 5080 (every step in full; where the Windows section at the top differs, that section holds)

Use a native Windows shell: PowerShell, or the Git Bash that Claude Code uses on Windows. Do not use WSL. Inside WSL the browser is a Linux browser that does not draw on the card the way the film needs, and the test stops there.

### A1. Tools

Run these and note the answers:

```
node -v
git --version
ffmpeg -version
nvidia-smi
gh --version
```

Node must be 20 or newer. `ffmpeg -version` must show `--enable-libx264` and `--enable-libvpx`. `gh` is needed only for step 3. Google Chrome must be installed; there is no command for it here, because the test starts Chrome itself and says in plain words when it did not start. The free disk needs no command either: the test prints it, together with the disk the whole run needs.

What is missing, install with winget, then open a new shell so the new program is found. The two `--accept` flags answer the questions winget would ask, which your shell cannot answer:

```
winget install --id OpenJS.NodeJS.LTS -e --accept-source-agreements --accept-package-agreements
winget install --id Git.Git -e --accept-source-agreements --accept-package-agreements
winget install --id Gyan.FFmpeg -e --accept-source-agreements --accept-package-agreements
winget install --id Google.Chrome -e --accept-source-agreements --accept-package-agreements
winget install --id GitHub.cli -e --accept-source-agreements --accept-package-agreements
```

If Git Bash does not find `winget`, run the same line through PowerShell: `powershell -NoProfile -Command "winget install ..."`. An installer may show a Windows permission prompt; Brandon answers it. If a new program is still not found after a new shell, tell Brandon to close and open Claude Code once.

### A2. The project

The clone must lie on a drive with at least 80 GB free. If Brandon's first instruction has already made the clone, use it and do not make a second one. Go into its folder and run:

```
git pull --ff-only
npm ci
```

If the repo is not on this machine yet:

```
git clone --depth 1 -c core.autocrlf=false https://github.com/BrandonChurch93/Solar-System-Perplexity.git
cd Solar-System-Perplexity
npm ci
```

In PowerShell `npm ci` can answer that running scripts is disabled on this system. Then run `npm.cmd ci`. It is the same program, and no system setting has to change.

The repo is public, so the clone needs no sign in. Only the upload of A6 needs `gh` to be signed in. Do not run `gh auth login` yourself: it asks questions on the keyboard, which your shell cannot answer. When it is needed, ask Brandon to run `gh auth login` and then `gh auth setup-git` in a terminal window of his own.

### A3. Step 1: the test (draws test frames only, no film)

Before it, ask Brandon to close games and other programs that use the graphics card, and tell him that a Chrome window will open and close several times and must be left alone and not minimized. Then start the test as a background task (see Rules):

```
node node_modules/tsx/dist/cli.mjs tools/capture-check.ts --expect-gpu "RTX 5080" >> capture-check.log 2>&1
```

Read `capture-check.log` until its last line starts with `VERDICT:` or the background task has ended. A task that ended without a `VERDICT:` line is a stop: report the whole log. Before you start the test a second time, rename the old log (`mv capture-check.log capture-check-1.log`), so that an old verdict is not read as the new one. The first run builds the film's page (a minute or two) and fetches the handoff files (about 180 MB) before it draws. On the card the whole test should take minutes (STATED, not measured). In software it takes hours, and the test stops before that.

A Chrome window opens and closes several times. Leave it alone and do not minimize it; it may sit behind other windows.

What the test does:

1. It reads the machine and stops inside WSL.
2. It proves that the code is the approved build (engine hash `05c59870942dd2eb` since the fourth cure, `a455bc02904b0d42` before it) and fetches the large handoff files (the subtitle strips, the sound, the reference frames) from the branch `handoff-local-render-assets`, each proved by size and sha256.
3. It proves that ffmpeg can encode with libx264 and can read the see through subtitle strip.
4. It draws 6 small frames, 24 frames at 1920 by 1080 and 13 frames at 3840 by 2160 with the film's own capture tool.
5. It compares every frame with the same frame of the approved film, writes side by side pictures, and works out the hours and the disk the whole film needs.

How the test proves that the film is drawn on the graphics card and not in software:

- The capture tool asks the browser page that draws the film for the name of its graphics (the WebGL value UNMASKED_RENDERER). With `--expect-gpu "RTX 5080"` the tool stops before the first frame when that name does not hold the words "RTX 5080". It also stops when the name is a software renderer (SwiftShader, llvmpipe, Microsoft Basic Render Driver). The name is written to the report and to `manifest.json` of every run. After each draw test the test tool reads the name again from that test's own `manifest.json` and stops when the words are not in it, so a test that drew nothing cannot pass as proof of the card.
- While frames are drawn, the test reads `nvidia-smi` every two seconds and writes the busiest value and the most memory in use to the report. A card that stays idle while frames are drawn gives the verdict LOOK.
- The time per frame is in the report. In software one 4K frame of this film took about three minutes in the cloud, after a first start of more than an hour and a half (MEASURED there). On the card a frame should take seconds.

The test ends with one line: `VERDICT: PASS`, `VERDICT: LOOK` or `VERDICT: STOP`. Its files:

- `out/work/capture-check/REPORT.md` (the whole report in plain words)
- `out/work/capture-check/report.json` (the same as numbers)
- `out/work/capture-check/side/` (side by side pictures: the approved film left, this machine right)

### A4. Report for step 1

Give Brandon one block he can copy, with:

- the answers from A1 and the commit (`git rev-parse HEAD`)
- the full text of `out/work/capture-check/REPORT.md`
- if the test stopped early: the full error text, uncut

Then open the folder `out/work/capture-check/side/` for him (on Windows `explorer "out\work\capture-check\side"`, with the quotes; the exit code of `explorer` means nothing) and ask him to look at the 4K pictures at full size. If no window opens, give him the full path of the folder. Then stop and wait.

- Verdict PASS and Brandon says "go": do step 2.
- Verdict LOOK or STOP, or Brandon does not like a picture: stop. Brandon takes the report to the Builder. Change nothing yourself.

### A5. Step 2: the render (only after "go")

Keep the machine awake and its display on for the run. Note the two old values first, then switch sleep and the display timer off. They are set back at the end of A6:

```
powershell -NoProfile -Command "powercfg /query SCHEME_CURRENT SUB_SLEEP STANDBYIDLE"
powershell -NoProfile -Command "powercfg /query SCHEME_CURRENT SUB_VIDEO VIDEOIDLE"
powershell -NoProfile -Command "powercfg /change standby-timeout-ac 0"
powershell -NoProfile -Command "powercfg /change monitor-timeout-ac 0"
```

Each old value is the line "Current AC Power Setting Index" of its query. It is a number of seconds written in hexadecimal: `0x00000708` is 1,800 seconds, which is 30 minutes, and `0x00000000` means that the timer was off already.

The render. It draws 10,800 frames at 3840 by 2160 and encodes them in parts of 600 frames; the frame pictures of a part are removed when its part is proved. Start it as a background task (see Rules):

```
node node_modules/tsx/dist/cli.mjs tools/capture.ts --format uhd --rate 2 --tier final --expect-gpu "RTX 5080" >> render-uhd.log 2>&1
```

- Every ten frames it writes a line with the pace and the time left. Read the last lines of `render-uhd.log` about every five minutes (the wait of the Rules), and tell Brandon the time left after the first read.
- It has ended well when the last line of the log starts with `capture: the film is`.
- If the background task has ended and the last line of the log does not start with `capture: the film is`, start the same command again. It goes on after the last finished frame. A quiet log is not a stop: ask your shell tool whether the task still runs, and never start a second render beside a running one. If it stops three times at the same frame or with the same error, stop and report.
- Tell Brandon before the start: while it runs he must not minimize the Chrome window, lock the screen, start a game or close the window you work in, and the monitor stays on (item 9 of the unknowns).
- When it ends, the captured film is `out/work/capture/uhd-r2-final/grand-tour-uhd-60fps.mp4` and its record is `out/work/capture/uhd-r2-final/manifest.json`.

Then the finish, which lays the approved subtitles over the picture, adds the approved sound and writes the two release files. It encodes the whole film twice and can take up to an hour (STATED), so it is a background task as well:

```
node node_modules/tsx/dist/cli.mjs tools/capture-finish.ts >> finish.log 2>&1
```

When the task has ended, the last line of `finish.log` must be `FINISH: PASS`. With any other last line then, stop and report.

Sleep and the display timer stay off until the upload of A6 has ended. They are set back there.

### A6. Step 3: bring it back

The Builder picks the release up from a GitHub release of this repo (public, like the repo, until the build is complete). The 4K film is close to 2 GB, so the upload can take from minutes to an hour. Start it as a background task (see Rules), in the repo folder:

```
gh release create local-render-4k60 --title "Local render 4K 60 fps" --notes "Drawn on Brandon's machine. See finish-report.json." "out/release/Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4" "out/release/Solar System Fly-Through - Without Prompt 60 fps from the 4K picture - 1920x1080.mp4" out/release/finish-report.json out/work/capture/uhd-r2-final/manifest.json out/work/capture-check/REPORT.md out/work/capture-check/report.json >> upload.log 2>&1
```

It has ended well when `upload.log` ends with the address of the release.

- If `gh` is not signed in: ask Brandon to run `gh auth login` in a terminal window of his own (see A2), then start the upload again. On the MacBook run do not wait for him: leave the files where they are and write their full paths into the log. On the Windows run W8 holds.
- If `gh` answers that the release or the tag exists already: put `-2` behind `local-render-4k60` and start it again.
- If the upload fails for another reason, do not try another way. Leave the files where they are and give Brandon the full paths of the six files in the command. He can then bring the 1920 by 1080 film and the four small files to the Builder chat. The 4K film stays on the machine until the Builder says how to send it.

When the upload has ended, or as soon as you stop and report, set sleep and the display timer back to the old values, in minutes (`0x00000708` is 30 minutes):

```
powershell -NoProfile -Command "powercfg /change standby-timeout-ac <old minutes>"
powershell -NoProfile -Command "powercfg /change monitor-timeout-ac <old minutes>"
```

### A7. Report for step 2

One block with: the last 40 lines of `render-uhd.log`, the whole of `finish.log`, the full text of `out/release/finish-report.json`, the address of the release (or the full path of `out/release/`), and the free disk space (`powershell -NoProfile -Command "Get-PSDrive -PSProvider FileSystem"`).

### A8. Cleanup

Delete nothing until the Builder has confirmed that the release arrived and is good. Then the render files can go: the folder `out/work/capture/`, the folder `out/work/capture-check/` and the log files in the repo folder. Keep `out/release/`.

### A9. Second run, or fallback: 1080p at 60 frames a second

Only when Brandon asks for it; his asking is the go for this run. If the test of step 1 did not end with PASS, start it only when Brandon says that the Builder has read the report of that test and allows the 1080p run. The test of step 1 covers this run as well (its 24 frames at 1920 by 1080), so it is not run again. Same rules and the same machine for the whole film. Switch sleep and the display timer off before this run and set them back after its upload, as in A5 and A6. Both commands are background tasks, one after the other: start the second only when the last line of `render-1080p.log` starts with `capture: the film is`. When the second has ended, the last line of `finish-1080p.log` must be `FINISH: PASS`.

```
node node_modules/tsx/dist/cli.mjs tools/capture.ts --format master --rate 2 --tier final --expect-gpu "RTX 5080" >> render-1080p.log 2>&1
node node_modules/tsx/dist/cli.mjs tools/capture-finish.ts --format master >> finish-1080p.log 2>&1
```

It writes `out/release/Solar System Fly-Through - Without Prompt 60 fps - 1920x1080.mp4`, and a new `out/release/finish-report.json` over the old one, so upload the 4K release first if there is one. The captured film is `out/work/capture/16x9-r2-final/grand-tour-16x9-60fps.mp4`. Bring it back the same way under its own name, then report as in A7:

```
gh release create local-render-1080p60 --title "Local render 1080p 60 fps" --notes "Drawn on Brandon's machine. See finish-report.json." "out/release/Solar System Fly-Through - Without Prompt 60 fps - 1920x1080.mp4" out/release/finish-report.json out/work/capture/16x9-r2-final/manifest.json out/work/capture-check/REPORT.md out/work/capture-check/report.json >> upload-1080p.log 2>&1
```

## Part B: the MacBook Pro with the M4 Pro (see the MacBook section)

Same steps and the same rules as Part A, with these differences.

- Tools: `brew install node ffmpeg gh` for what is missing; Google Chrome must be installed. If `brew` itself is missing, stop and tell Brandon: its installer asks for his password, so he installs it himself (https://brew.sh). On the run of the MacBook section do not wait for him: see "Without brew, without a password" there. Record `sw_vers`, `sysctl -n machdep.cpu.brand_string`, `node -v`, `ffmpeg -version`, `df -h ~`.
- The clone: as in A2. If Brandon's first instruction has already made it, use it where it lies. If not, clone into the home folder with the clone command of A2, then `npm ci`.
- Keep the Mac on power with its lid open. The long commands are background tasks with a log, as in Part A. `caffeinate -dis` in front keeps the Mac and its display awake while a command runs; no `screen` and no `tmux` is needed. The `powercfg` lines of A5 and A6 are for Windows only; leave them out on the Mac.
- The name of the graphics is Apple's, so the words are "Apple":

```
caffeinate -dis node node_modules/tsx/dist/cli.mjs tools/capture-check.ts --expect-gpu "Apple" >> capture-check.log 2>&1
```

- Step 2 on the Mac, only after PASS and "go" (on the run of the MacBook section the go is given and `--ignore-limits` is added, as written there):

```
caffeinate -dis node node_modules/tsx/dist/cli.mjs tools/capture.ts --format uhd --rate 2 --tier final --expect-gpu "Apple" >> render-uhd.log 2>&1
caffeinate -dis node node_modules/tsx/dist/cli.mjs tools/capture-finish.ts >> finish.log 2>&1
```

- Open the pictures with `open out/work/capture-check/side`.
- Step 3 on the Mac: the upload command of A6 with the name `local-render-4k60-mac` in place of `local-render-4k60`, and `caffeinate -dis` in front of it.
- Disk: see "Disk" below. Run `df -h ~` before the run and after every hour. Under 15 GB free, end the run and report.
- Without `--ignore-limits` the capture tool is expected to stop at its machine check on the Mac, for the point size. The MacBook section says why the flag is allowed on the Mac and on what condition; see also item 11 of the unknowns below.

## Disk

The sizes marked STATED are worked out, not measured. Step 1 measures the size of a 4K frame on the machine and prints the disk the run needs ("Keep N GB free"). Use that number over this table.

| What lies on the disk | Size |
| --- | --- |
| The clone made with `--depth 1` | about 5 GB (MEASURED: the files are 2.9 GB; STATED by a cloud machine that made this clone: 4.9 GB in all, of that 2.2 GB git's own store) |
| `node_modules` after `npm ci` | 0.3 GB (MEASURED) |
| The built page in `dist/`, made by the first run | 1.3 to 2.3 GB (STATED by the cloud machine: 1.3 GB; MEASURED on the Builder's machine: 2.2 GB) |
| Frames waiting to be packed, at most 600 PNG files at a time | 4 to 15 GB at 4K (STATED; MEASURED on the one 4K frame drawn in the cloud: 16.7 MB, so 600 like it are 10 GB) |
| The packed parts of the capture | 3 to 11 GB at 4K (STATED; the one 4K frame drawn in the cloud packs to 1 MB by itself, and frames packed in a row take less) |
| The joined capture | 3 to 11 GB at 4K (STATED) |
| The release films | under 2 GB for the 4K film and under 1 GB for the 1920 by 1080 film (the finish tool caps the bit rate and ends with STOP on a film of 2 GB or more, because GitHub takes release files under 2 GB only) |
| In all at the peak | 25 to 50 GB at 4K (STATED) |

- Windows desktop: Brandon says it has terabytes free. Clone onto that disk. Nothing else is needed.
- MacBook Pro: Brandon says about 100 GB are free and that he can make it 150 GB. By the table the 4K run fits in 100 GB (STATED). Step 1 settles it: if its report asks for more than the disk has, the verdict is LOOK and you stop. On the run of the MacBook section the disk rule written there holds instead.
- The capture tool stops by itself when less than 1 GB is free, and a stopped run continues where it stopped when you start the same command again.
- A 1920 by 1080 run needs about a quarter of the frame, part and film sizes above.

## What is measured, what is stated, what is unknown

MEASURED means the Builder ran it and read the result. STATED means worked out or taken from someone's word. UNKNOWN means nobody has run it yet; each UNKNOWN names the check that settles it.

MEASURED, in the cloud, on Linux, drawn in software:

- The picture code of this commit is the approved build with its four cures: engine hash `05c59870942dd2eb`. It was `a455bc02904b0d42` until the fourth cure, which changes no drawn pixel. The test stops if your clone has another one.
- The capture tool at twice the frame rate draws the approved film's frames plus one new frame between each pair: capture frame 2k is film frame k. Proved on proof frames and on the parts of the cloud 60 fps film that are back.
- One 4K frame of the film was drawn in the cloud, in software, by the capture tool (capture frame 3480: Earth, whole view, film frame 1740): against the approved film it gives 38.06 dB PSNR and SSIM 0.967 after scaling down, and at full size it holds more detail than the approved film scaled up twice (clouds, coasts, city lights, stars as finer points). That is one frame of one stop.
- The subtitle strip equals the approved subtitles: 54.6 to 62.1 dB PSNR against the approved subtitle picture on 15 frames of five cues of the finished 4K strip, and outside the strip the picture is left bit for bit (16 of 16 frames). The strip for the 1920 by 1080 run gives 53.8 to 61.6 dB on the same frames and leaves the picture outside it bit for bit as well.
- The sound file is the approved sound, cut out of the approved film without a new encode: 180.000 seconds, 8,439 packets.
- The file names of the repo are safe on Windows: 4,188 files, no forbidden characters, no two names that differ only in upper and lower case, no reserved names, longest path 124 characters, no links.
- What ran of the handoff tools before this commit: here, in a test tree without a browser and on frames made from the approved picture, the capture tool packed and joined 60 frames in three parts (exit 0), the finish tool ended with `FINISH: PASS` on captures of 480 and of 60 frames with the sound equal bit for bit, and the test tool compared 43 frames, wrote its tables and side by side pictures, and stopped on a graphics name without the words asked for. MEASURED on 2026-11-28, after the handoff commit, on a cloud machine without a graphics card (the browser drew in software, SwiftShader, and the words asked for were SwiftShader): the test tool's first draw test in a browser, six small frames (960 by 540), ran to its end with exit code 0, and the engine hash of the page was the approved one. The tool found all six frames equal to their reference frames, and the Builder checked them again by other means: each is the same as its reference frame pixel for pixel. The tool then printed `VERDICT: LOOK`, as it must when a run draws no frame at the film's size. In software it took 1 hour 45 minutes (66 minutes for the first frame with the build of the page and the warm up, then 77 to 657 seconds a frame), which says nothing about a machine with a graphics card. That run used the test tool of commit 6987a16; the tool here differs from it by one added check of the graphics name, which was tested without a browser. Not run at all: the test tool's draw tests at 1920 by 1080 and at 4K in a browser, and the finish tool on a drawn capture. Step 1 on your machine is the first run of those.

STATED:

- Hours for the whole 4K film: 15 to 18.9 on the RTX 5080 under Direct3D 11 and 7.4 to 9.5 under Vulkan (STATED by Claude Code from the test on that machine on 2026-11-27; the Builder's earlier guess of 3 to 5 was wrong), and 8 to 18 on the M4 Pro, which is a guess. Step 1 measures the time per frame and prints the hours; use its number.
- The disk sizes in the table above.
- Sharpness at 4K, worked out from the sizes of the maps (every globe map is 8,192 by 4,096; the stars are drawn as points from a list and no map limits them): whole views gain the full 4K sharpness; in the close parts of the flights in and out, where a globe's disc is larger than about 1.2 times the height of the frame, the map has less than one point per pixel, so those frames gain less. No frame is softer than the 1920 by 1080 film.
- Apple graphics is said to allow points up to 511 pixels (not measured by the Builder).

UNKNOWN, with the check that settles each:

1. Nothing in this file has run on Windows or on a Mac. Check: step 1. It is made to stop early and say why.
2. Whether `gh` on the machine is signed in for the upload. The clone itself needs no sign in: the repo is public since 02:37 UTC on 2026-11-28 and stays so until the build is complete (MEASURED from a machine without an account: the page, this file and a git read all answered). Check: `gh auth status`. If it is not signed in, Brandon runs `gh auth login` in a terminal window of his own when he is at the machine.
3. Whether Chrome draws on the RTX 5080 and not on the processor's own graphics or in software. Check: step 1 prints the graphics name that the film's page reports and stops before the first frame if the words "RTX 5080" are not in it; it also reads the card's load with `nvidia-smi` while frames are drawn. After each draw test the test tool reads the name again from the test's own record and stops when the words are not in it (that second check is MEASURED on a made record: an empty name stopped it, a name with the words went through).
4. Whether the card draws the same picture as the approved film, which was drawn in software. Drivers round differently. Check: step 1 compares 24 frames at 1920 by 1080 and 13 frames at 4K with the approved film and ends with PASS, LOOK or STOP.
5. Whether anything is soft at 4K (maps, stars, rings). Check: the 13 side by side pictures of the 4K test carry a second row at full size. Show them to Brandon before step 2.
6. The time per frame, and with it the hours. Check: step 1.
7. How long the first start takes on Windows, where Direct3D builds the film's drawing programs. Minutes are possible. Check: the first lines of step 1; the tool waits by itself.
8. Whether Windows resets the graphics driver on the heaviest frames (its two second limit for one drawing call). Sign: the capture tool reports a lost graphics context and stops. Check: start the same command again; it continues where it stopped. If it stops at the same frame three times, stop and report. Do not change the registry (TdrDelay) without Brandon's word.
9. Whether a locked screen or a display that is off slows Chrome on Windows. Check: the capture prints its pace; compare before and after. Safest: leave the screen on and unlocked.
10. Whether the 4K buffers fit in the graphics memory (16 GB on the RTX 5080; shared memory on the Mac). Check: the 4K frames of step 1.
11. Mac only: the film's list of needs asks for points up to 1,000 pixels and Apple graphics is stated at 511. The need is a stated safety number: the largest points the film draws are about 60 pixels at 4K (read in the source, see the MacBook section). The Builder therefore allows `--ignore-limits` on the Mac for that one line and for no other. Not known until the test has run on the Mac: the real limit there, and whether Apple graphics draws the star points like the approved film. Check: the report of the test names the limit, and its side by side pictures show the stars.
12. Mac only: whether the 4K run fits the free disk. Check: the disk line of step 1.
13. Whether your shell tool keeps a background task alive for hours. Check: ask your shell tool for the state of the task. If the task is gone and its log does not show a good end, start the same command again; it goes on where it stopped. Never start a second one beside a task that still runs.
14. Whether `gh` uploads a film of nearly 2 GB in one go on Brandon's line. Check: `upload.log` ends with the address of the release. If it does not, the films stay in `out/release/` and Brandon tells the Builder.
15. Whether the Windows commands that do not touch the film (winget, explorer, powercfg, the log reads) behave in your shell as written. They were written from the documentation and not run. Check: each prints an error if it does not; report the error and go on only if the step was not needed.

## If something goes wrong

- Copy the full text of the error. Do not shorten it.
- Do not change flags, files or system settings to get around it.
- If you switched sleep or the display timer off, set them back first (end of A6).
- Tell Brandon which step stopped. He takes it to the Builder.
