# Komorebi shared foundation

## Layout

- shared/theme.css contains the paper palette, typography, focus and reduced-motion styles.
- shared/ui.js creates small React primitives using the widget's React instance.
- shared/core.js contains local calendar keys, timer math and the task adapter contract.
- shared/store.js provides validated, revisioned atomic local JSON storage.
- shared/cli.js exposes preferences to a single short-lived Node process per explicit read or write.

## Installation and use

Keep shared modules in ~/Library/Application Support/Komorebi/foundation.
Übersicht entry files belong in ~/Library/Application Support/Übersicht/widgets.
Widgets can import the shared JS modules by absolute path when their entry files are created. Import the CSS in the entry file or inject its contents through Übersicht's style export after verifying the installed renderer. No widget entry is enabled by this foundation.

Local data belongs in ~/Library/Application Support/Komorebi/data. Preferences are separate from content. Stores are created only on write. The CLI currently exposes preferences only. Add a validator and explicit CLI operation for each content store when its widget needs it. Use the absolute path to Node in Übersicht commands because GUI PATH can differ from the shell.

## Task integration

The source app is ~/Desktop/Old Projects/Web-Apps/personal-todo. Its daily names and local date rules are in src/lib/tasks.ts. Daily completions use user_id, task_name and date. Weekly tasks have stable IDs and tab IDs. Goals have a master list and app-specific reconciliation logic in src/pages/Goals.tsx. The app uses authenticated Supabase access.

The default adapter reports disconnected. A provider must implement read and setCompletion before it can be connected. Writes must enforce authorization, revision checks and operation idempotency on the server. The existing app's observed daily upsert does not establish those guarantees. No credentials or task data have been copied.

## Persistence

Writes acquire an exclusive per-store lock, check the expected revision, write a private temporary file and rename it atomically. Invalid or newer schemas are preserved and rejected. A crashed writer can leave a .lock file. Check that no writer is running before removing a stale lock. Future schema migrations must back up the original before writing.

## Verification

Run npm test in this directory. Tests use temporary folders. Native Übersicht rendering, keyboard focus and task authentication remain unverified. The installed Übersicht version observed was 1.6. The built-in display reports 1470 × 956 logical resolution.

## Dependencies and assets

Node.js built-in modules and Übersicht's React renderer are used. No third-party packages or production artwork are included.

## Rollback

Remove only the foundation directory after removing any widget imports that depend on it. Preserve the data directory. No existing widget or task app files are modified.
