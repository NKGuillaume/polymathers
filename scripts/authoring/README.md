# Writing a pathway

Drafts are plain text; two scripts turn them into `content/`. `example.txt` and `example.tasks.txt` are the drafts of `meditations`.

```bash
python scripts/authoring/build.py . draft.txt                          # lessons, concepts, choice and number questions
python scripts/authoring/tasks.py . draft.tasks.txt <subject> <pathway>  # hands-on tasks
```

Run both, in this order. `build.py` checks number answers and code output, the size of each question bank, sources and long dashes, and refuses a concept another pathway already teaches. It overwrites that pathway's lessons, so edit the draft, not the output. Needs Python 3 and PyYAML.
