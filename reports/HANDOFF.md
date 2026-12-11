# Foundation handoff

[Hook MP4](../out/gun-breathing/GB_EP001_ZENITSU_HOOK_POC_540p.mp4) · [Thumbnail](../out/gun-breathing/GB_EP001_ZENITSU_THUMBNAIL.jpg) · [Series Bible](../video/series/GUN_BREATHING/instructions/SERIES_BIBLE_V1.0.md) · [Wishlist](../video/series/GUN_BREATHING/wishlist/EPISODE_WISHLIST.md) · [QA](FOUNDATION_TEST_REPORT.md) · [Audit](PROJECT_AUDIT.md) · [Migration](MIGRATION_REPORT.md)

## Workspace and changes

Workspace: D:/desktop/in this town demon slayer. Git root: video/. Engine: Remotion 4.0.549, React Three Fiber and Three.js. Shared V2.1 assets and rig, deterministic pose sampling, camera, post-processing, procedural SFX and word captions are reused through the existing source. The 12-second technical proof shows Zenitsu's reveal, fictional relic transformation, a Flash Shot that breaks a stone marker, stats, rank with bass and the Akaza challenge.

New source is grouped in video/src/gun-breathing.tsx and video/series/GUN_BREATHING/ with the database, systems, tests, editorial instructions, wishlist and GB001 scaffold. Root README, AGENTS, project state, decisions, changelog, lessons, shared instructions and reports are workspace documents outside the nested Git root.

## Create a draft episode

From video/, run node series/GUN_BREATHING/systems/new-episode.mjs GB002 to scaffold a catalog draft. Start with the series README for the preview, validation and export commands.

## Pending

Approve the future rank thresholds and Zenitsu's proposed S with four draft forms, then approve the script and outcome before producing an editorial hook. Vibi's legacy route needs live verification before Joel voice-over can be generated. The POC uses synchronized SFX, and the existing V2.1 had a frame-level regression check. The pilot score, visuals and artwork are draft. Non-pilot character profiles are catalog seeds. Eleven Breathing themes are design entries; Thunder, Water and Flame have technical effects. Review the 6.47-second rank approach against the 9.23-second standard variant. All editorial gates remain open.

## Git

Branch: feature/gun-breathing-foundation-v1.

- 97205f4 feat(gun-breathing): implement foundation and technical hook
- e8924f5 docs(gun-breathing): add production bible and pilot scaffold

The repo started without a commit. Both commits contain only new foundation files, so a checkout of the commits alone depends on the existing shared engine files in the workspace. The pre-existing Git index entries were verified against the checkpoint and retain their original blob IDs and modes. The commit author is Codex (per-command identity).
