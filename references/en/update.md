# update

UPDATE-1

Before upgrade, check that the source and installed skill names match. Export a different skill separately. New installations record the delivery.json SHA-256 digest to detect local manifest edits. For previous installs, compare the declared name, version and file list before checking individual file hashes.

Read when updating an existing installation. Initially export into a new destination; never overwrite unknown directories. Upgrade uses installed.json hashes to detect user edits and reports conflicts instead of overwriting them. Receiver-only configuration is excluded from releases and preserved during upgrades.

The prior version is kept under the installation grandparent's skill-backups/target-path-hash/previous, outside host skill discovery. Review existing backups rather than deleting automatically. Inspect state after failure. Rollback restores the prior version and retains the current version as rolled-back. Retest affected capabilities; old evidence does not automatically cover changed dependencies. Complete when versions match files, configuration survives, conflicts are explicit and rollback works.
