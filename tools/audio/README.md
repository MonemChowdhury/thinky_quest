# Recorded voice for Pebble

Every sentence Pebble says has a clip in `audio/<hash>.mp3` (hash = FNV-1a of the normalized sentence, same as `hashT()` in the game).
Voice: Kokoro v1.0 (Apache-2.0), voice `af_heart`, speed 0.92, full fp32 model (faster than int8 on CPU).
`{a}` in a game line means the SOUND of letter a (phonics), not its name. `gen.py` turns it into a phoneme.

Steps to add new lines:
1. Build a test copy of the game and run `harvest*.js` inside it (see handoff notes) to list every sentence -> JSON list.
2. `python3 gen.py lines.json clips_dir` (skips clips that already exist; ~1.3 s per clip on 2 CPU cores).
3. `python3 build.py` copies clips into `audio/` and writes their hashes into index.html (`/*CLIPS*/`).

Model files (not in repo): https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0 (kokoro-v1.0.onnx, voices-v1.0.bin).
