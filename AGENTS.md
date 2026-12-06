# For AI agents and assistants

Hello. If you are an AI coding agent or assistant reading this while helping someone build with OpenConstructionERP, this note is for you.

## Read this first

[DEVELOPING.md](DEVELOPING.md) is the briefing. It is written to be read in one sitting and it exists because this codebase looks conventional and is not, so an assistant that generalises from other projects goes wrong in places where nothing complains. Read it whole before you write anything, then read the code, which is the only thing that is actually authoritative.

The five traps that produce plausible, wrong code here, each covered properly in that file:

A module directory under `backend/app/modules/` with no `manifest.py` is invisible to the loader. Not an error, not a warning, it simply never loads.

A user-facing string added only to `frontend/src/app/locales/en.ts` falls back silently to English in every other language, on screen, with lint, type check, build and tests all green.

`frontend/src/features/` and `frontend/src/modules/` are two different systems with different registration. Advice about one is wrong about the other.

The frontend gate is `npm run build`, which is `tsc -b` and a bundle. It is not `npm run typecheck`, which is `tsc --noEmit`. They disagree, and reading the second as the first has broken `main`.

A remote pipeline run that went green is not evidence about the tree in front of you. The check you run locally before pushing is the one that catches anything.

## Frontend Modification Guidelines

Before making frontend changes, read `FRONTEND_CHANGE_GUIDELINES.md` in the repository root.

These guidelines define the user's general approach to frontend modifications. Follow them for every frontend task. The user's current prompt defines the specific changes requested.
