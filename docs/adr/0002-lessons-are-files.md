# Lessons are files, published by script

Lessons are authored and reviewed as files in the repo. The import script writes them from an allowed book. The owner reviews them as file changes. A publish script validates them and upserts them into the database under stable slugs, never deleting rows a learner's progress points to. We chose this over an admin web view (engineering review D3) because a single owner reviews content: files give history, diff review and validation for free, with no extra screens to build or secure.

## Consequences

- Content can only be published by someone who can run the publish script with the server key. There is no in-app editing.
- Renaming a lesson keeps its slug. Changing a slug orphans learner progress, so the publish script refuses it.
