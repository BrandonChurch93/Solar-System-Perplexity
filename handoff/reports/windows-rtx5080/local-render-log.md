# Local render log: the 4K 60 fps film on Brandon's Windows PC (RTX 5080)

**FINISH: PASS at 2026-11-28 09:07:09 MST.** The 4K film is whole and checked. It is not uploaded yet, because `gh` is not signed in on this PC (see the end of this log).

## Machine and code

- Windows 11 Home 10.0.26300, AMD Ryzen 7 9800X3D, 66.2 GB RAM, NVIDIA GeForce RTX 5080 16 GB, driver 616.92, on AC power.
- Graphics: `ANGLE (NVIDIA, NVIDIA GeForce RTX 5080 (0x00002C02) Direct3D11 vs_5_0 ps_5_0, D3D11)`, Chrome 158.0.8127.37. Direct3D 11 throughout; no `--angle`.
- Commit of the finished film's manifest: `9610b934fc10b433be25caedb95c607c8e3995c3` (CURE 4). Engine hash `05c59870942dd2eb`. Frames 0 to 10799 except 8597 were drawn at `0562a78` (CURE 3, engine `a455bc02904b0d42`), and 8597 at `9610b93`, joined with `--mixed` as W6 allows: CURE 4 changes no drawn pixel.
- Tools: Node v24.13.0, git 2.56.0, ffmpeg 9.1 full_build (libx264, libvpx-vp9), gh 2.106.0 (not signed in).

## Times (MST, 2026-11-27 to 28)

| Step | Start | End | Length |
|---|---|---|---|
| First test (`852ebae`, D3D11), LOOK, Neptune wrong | 27th 20:26:54 | 20:35:08 | 8 min |
| GL and Vulkan tests, LOOK both | 21:05 | 21:40 | 35 min |
| Test of CURE 1 `9365ac1`, LOOK (5 lines) | 22:42:04 | 22:50:08 | 8 min |
| Test of CURE 2 `c980c36`, LOOK (3 lines) | 28th 00:01:27 | 00:09:29 | 8 min |
| Test of CURE 3 `0562a78`, LOOK (1 line: master 9916) | 01:01:52 | 01:09:55 | 8 min |
| **Render, frames 0 to 8596** (started on Brandon's word over that one LOOK line) | 01:10:10 | 06:11:40 | 5 h 01 min |
| Stops at 8597, W7 restarts 2 and 3 | 06:11:40 | 06:15:45 | 4 min |
| Waiting for the Builder (GPU idle) | 06:15 | 07:10 | 55 min |
| **Rest, frames 8598 to 10799** (`--from 8598 --chunk 0 --no-join`, Brandon's "Continue with the build", confirmed by the Builder) | 07:10:06 | 08:21:49 | 1 h 12 min |
| Test of CURE 4 `9610b93`, **PASS** | 08:27:33 | 08:35:41 | 8 min |
| **Render with `--mixed`: 8597, parts 15 to 18, the join** | 08:35:51 | 08:49:19 | 13 min |
| **Finish** (W8) | 08:49:29 | 09:07:09 | 18 min |

- Drawing in all: about **6 h 26 min** of GPU time for 10,800 frames at 3840 by 2160.
- From the render's start to `FINISH: PASS`: 7 h 57 min. From the first test: 12 h 40 min.
- **Seconds per frame** (manifest): 1.968 s a frame in all, 1.513 s of it drawing. The tests' estimates of 15 to 19 h were far too high: the test jumps between stops, and the film does not.

## Every stop and restart

- 42 frames in the main runs and 6 in the rest run failed once with `page.evaluate: TypeError: Failed to fetch`. The tool opened a fresh page itself, and each passed at try 2. None needed try 3, and no task ended because of them.
- Capture frame 8597 (Uranus, the frame between film frames 4298 and 4299) failed three times per run, on three runs: "uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them". Stopped per W7 and reported in `render-blocked-8597.md`. Cause: the engine guard was stricter than a pixel. CURE 4 fixed it, and the frame drew in 35 s.
- No other stop, crash, lost context or disk warning. Free disk never fell below 1.2 TB.

## Proof frames of 8597

`full/9610b93-film-008596.png`, `-008597.png` and `-008598.png`: capture frames 8596, 8597 and 8598 cut from the joined film `grand-tour-uhd-60fps.mp4` (before the subtitles) at 3840 by 2160, 7.2 to 7.5 MB each. To my eye 8597 sits evenly between its neighbours: Uranus's limb, the rings and the Sun move smoothly across the three.

## The six files on the PC

| File | Bytes | Full path |
|---|---|---|
| The 4K film | 1,703,946,073 | `C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\release\Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4` |
| The film from the 4K picture at 1920 by 1080 | 507,112,956 | `C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\release\Solar System Fly-Through - Without Prompt 60 fps from the 4K picture - 1920x1080.mp4` |
| finish-report.json | 2,974 | `C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\release\finish-report.json` |
| manifest.json | 1,708 | `C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\work\capture\uhd-r2-final\manifest.json` |
| REPORT.md (test of `9610b93`, PASS) | 8,049 | `C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\work\capture-check\REPORT.md` |
| report.json | 20,950 | `C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\work\capture-check\report.json` |

- 4K film sha256: `29b25fdc067af6ac83e2bae80bd76c3179091cb4b4b7610cc566c2055a4f770d`.
- 1920 by 1080 film sha256: `ac020c46eea2e3f45de817eaca92216fb06618f34534fc89dfded946da0531a1`.
- The joined capture (before subtitles and sound) is `out\work\capture\uhd-r2-final\grand-tour-uhd-60fps.mp4`, 3,455,457,503 bytes.

## Upload

**Release: https://github.com/BrandonChurch93/Solar-System-Perplexity/releases/tag/local-render-4k60**

- Brandon signed `gh` in on this PC at about 11:37 MST (device login as BrandonChurch93, approved in his browser).
- The 4K film was uploaded first and alone, 11:37:54 to 11:43:43 MST. The other five files followed with `gh release upload` right after.
- All six files are on the release. GitHub writes dots for the spaces in the names:

| Asset | Bytes | sha256 by GitHub |
|---|---|---|
| `Solar.System.Fly-Through.-.Without.Prompt.4K.60.fps.-.3840x2160.mp4` | 1,703,946,073 | `29b25fdc067af6ac83e2bae80bd76c3179091cb4b4b7610cc566c2055a4f770d`, equal to the local file |
| `Solar.System.Fly-Through.-.Without.Prompt.60.fps.from.the.4K.picture.-.1920x1080.mp4` | 507,112,956 | `ac020c46eea2e3f45de817eaca92216fb06618f34534fc89dfded946da0531a1`, equal to the local file |
| `finish-report.json` | 2,974 | |
| `manifest.json` | 1,708 | |
| `REPORT.md` | 8,049 | |
| `report.json` | 20,950 | |

- Direct link to the 4K film: https://github.com/BrandonChurch93/Solar-System-Perplexity/releases/download/local-render-4k60/Solar.System.Fly-Through.-.Without.Prompt.4K.60.fps.-.3840x2160.mp4
- The films stay on the PC until the Builder confirms the release is good. After that, the render files are deleted, by Brandon's standing decision, and he decides on the two local films.

## Last 40 lines of render-uhd.log

```
    at Wo.renderFrame (http://127.0.0.1:50421/assets/index-Ls1YGKCk.js:4755:6710)
    at async Object.renderFrame (http://127.0.0.1:50421/assets/index-Ls1YGKCk.js:4755:19463)
    at async eval (eval at evaluate (:370:30), <anonymous>:1:162)
    at async <anonymous>:381:23
capture: 10800 frames (0 to 10799) of 3840 by 2160 at 60 frames a second, tier final, into C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\work\capture\uhd-r2-final
capture: 8597 of 10800 frames are already there, 2203 to render, in chunks of 600.
capture: frame 8597 failed (Error: page.evaluate: Error: uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them). A fresh page, try 2 of 3.
capture: frame 8597 failed (Error: page.evaluate: Error: uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them). A fresh page, try 3 of 3.
capture: page.evaluate: Error: uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them
    at Wo.renderSample (http://127.0.0.1:61781/assets/index-Ls1YGKCk.js:4755:10274)
    at http://127.0.0.1:61781/assets/index-Ls1YGKCk.js:4755:7390
    at Array.forEach (<anonymous>)
    at Wo.drawFrame (http://127.0.0.1:61781/assets/index-Ls1YGKCk.js:4755:7264)
    at Wo.renderFrame (http://127.0.0.1:61781/assets/index-Ls1YGKCk.js:4755:6710)
    at async Object.renderFrame (http://127.0.0.1:61781/assets/index-Ls1YGKCk.js:4755:19463)
    at async eval (eval at evaluate (:370:30), <anonymous>:1:162)
    at async <anonymous>:381:23
capture: 10800 frames (0 to 10799) of 3840 by 2160 at 60 frames a second, tier final, into C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\work\capture\uhd-r2-final
capture: 8597 of 10800 frames are already there, 2203 to render, in chunks of 600.
capture: frame 8597 failed (Error: page.evaluate: Error: uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them). A fresh page, try 2 of 3.
capture: frame 8597 failed (Error: page.evaluate: Error: uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them). A fresh page, try 3 of 3.
capture: page.evaluate: Error: uranus: the stars turn between two sky aims in a sample where the surface plate does not hide them
    at Wo.renderSample (http://127.0.0.1:53493/assets/index-Ls1YGKCk.js:4755:10274)
    at http://127.0.0.1:53493/assets/index-Ls1YGKCk.js:4755:7390
    at Array.forEach (<anonymous>)
    at Wo.drawFrame (http://127.0.0.1:53493/assets/index-Ls1YGKCk.js:4755:7264)
    at Wo.renderFrame (http://127.0.0.1:53493/assets/index-Ls1YGKCk.js:4755:6710)
    at async Object.renderFrame (http://127.0.0.1:53493/assets/index-Ls1YGKCk.js:4755:19463)
    at async eval (eval at evaluate (:370:30), <anonymous>:1:162)
    at async <anonymous>:381:23
capture: 10800 frames (0 to 10799) of 3840 by 2160 at 60 frames a second, tier final, into C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\work\capture\uhd-r2-final
capture: 10799 of 10800 frames are already there, 1 to render, in chunks of 600.
capture: the first frame took 31.5 s (0.3 s to render) and is 14.9 MB. At that pace 1 frames take about 31 s and the frames on disk at one time about 8.9 GB; 1232 GB are free.
capture: frame 8597, 10800 of 10800, 35.1 s a frame, about 0 s left
capture: part 15 of 18 is encoded and checked (600 frames, 178 MB); its PNG files are removed.
capture: part 16 of 18 is encoded and checked (600 frames, 179 MB); its PNG files are removed.
capture: part 17 of 18 is encoded and checked (600 frames, 195 MB); its PNG files are removed.
capture: part 18 of 18 is encoded and checked (600 frames, 167 MB); its PNG files are removed.
capture: all 10800 frames are there, each 3840 by 2160.
capture: the film is C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\work\capture\uhd-r2-final\grand-tour-uhd-60fps.mp4 (10800 frames, 180.00 s, 3455 MB). The manifest is C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\work\capture\uhd-r2-final\manifest.json.
```

## The whole of finish.log (ffmpeg progress lines left out: carriage-return lines starting with frame=)

```
capture-finish: writing Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4 ...
capture-finish: Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4
  3840 by 2160, 60/1 fps, 10800 frames, 180.000 s, 1703.9 MB, sound aac (the approved sound, bit for bit)
  sha256 29b25fdc067af6ac83e2bae80bd76c3179091cb4b4b7610cc566c2055a4f770d
  in step with the capture (PSNR above the subtitles, own frame against the frame before and after): frame 1188 48.6 / 39.3 / 39.3; frame 5400 48.8 / 22.5 / 22.6; frame 10044 48.9 / 35.6 / 37.8
capture-finish: writing Solar System Fly-Through - Without Prompt 60 fps from the 4K picture - 1920x1080.mp4 ...
capture-finish: Solar System Fly-Through - Without Prompt 60 fps from the 4K picture - 1920x1080.mp4
  1920 by 1080, 60/1 fps, 10800 frames, 180.000 s, 507.1 MB, sound aac (the approved sound, bit for bit)
  sha256 ac020c46eea2e3f45de817eaca92216fb06618f34534fc89dfded946da0531a1
  in step with the capture (PSNR above the subtitles, own frame against the frame before and after): frame 1188 38.1 / 36.4 / 35.9; frame 5400 38.0 / 22.5 / 22.6; frame 10044 39.2 / 34.9 / 35.4
capture-finish: the report is C:\Users\Brandon\Desktop\Space-Fkythrough\Solar-System-Perplexity\out\release\finish-report.json
FINISH: PASS
```

## out/release/finish-report.json

```json
{
  "at": "2026-11-28T15:49:31.150Z",
  "capture": "C:\\Users\\Brandon\\Desktop\\Space-Fkythrough\\Solar-System-Perplexity\\out\\work\\capture\\uhd-r2-final\\grand-tour-uhd-60fps.mp4",
  "graphics": "ANGLE (NVIDIA, NVIDIA GeForce RTX 5080 (0x00002C02) Direct3D11 vs_5_0 ps_5_0, D3D11)",
  "frames": 10800,
  "seconds": 180,
  "source": {
    "codec": "h264",
    "width": 3840,
    "height": 2160,
    "fps": "60/1",
    "pixFmt": "yuv420p",
    "packets": 10800,
    "seconds": 180,
    "audio": null,
    "audioSeconds": null,
    "formatSeconds": 180,
    "bytes": 3455457503
  },
  "films": [
    {
      "name": "Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4",
      "file": "C:\\Users\\Brandon\\Desktop\\Space-Fkythrough\\Solar-System-Perplexity\\out\\release\\Solar System Fly-Through - Without Prompt 4K 60 fps - 3840x2160.mp4",
      "bytes": 1703946073,
      "sha256": "29b25fdc067af6ac83e2bae80bd76c3179091cb4b4b7610cc566c2055a4f770d",
      "probe": {
        "codec": "h264",
        "width": 3840,
        "height": 2160,
        "fps": "60/1",
        "pixFmt": "yuv420p",
        "packets": 10800,
        "seconds": 180,
        "audio": "aac",
        "audioSeconds": 180,
        "formatSeconds": 180,
        "bytes": 1703946073
      },
      "soundSame": true,
      "sync": [
        {
          "frame": 1188,
          "same": 48.560793,
          "before": 39.298351,
          "after": 39.297902
        },
        {
          "frame": 5400,
          "same": 48.761489,
          "before": 22.464813,
          "after": 22.565997
        },
        {
          "frame": 10044,
          "same": 48.947764,
          "before": 35.630052,
          "after": 37.782002
        }
      ],
      "notes": []
    },
    {
      "name": "Solar System Fly-Through - Without Prompt 60 fps from the 4K picture - 1920x1080.mp4",
      "file": "C:\\Users\\Brandon\\Desktop\\Space-Fkythrough\\Solar-System-Perplexity\\out\\release\\Solar System Fly-Through - Without Prompt 60 fps from the 4K picture - 1920x1080.mp4",
      "bytes": 507112956,
      "sha256": "ac020c46eea2e3f45de817eaca92216fb06618f34534fc89dfded946da0531a1",
      "probe": {
        "codec": "h264",
        "width": 1920,
        "height": 1080,
        "fps": "60/1",
        "pixFmt": "yuv420p",
        "packets": 10800,
        "seconds": 180,
        "audio": "aac",
        "audioSeconds": 180,
        "formatSeconds": 180,
        "bytes": 507112956
      },
      "soundSame": true,
      "sync": [
        {
          "frame": 1188,
          "same": 38.141028,
          "before": 36.367174,
          "after": 35.942209
        },
        {
          "frame": 5400,
          "same": 38.01562,
          "before": 22.490331,
          "after": 22.62438
        },
        {
          "frame": 10044,
          "same": 39.158716,
          "before": 34.942744,
          "after": 35.393809
        }
      ],
      "notes": []
    }
  ],
  "ok": true
}
```

## Free disk at the end

```
C:              3.7T  2.5T  1.2T  69% /c
```
