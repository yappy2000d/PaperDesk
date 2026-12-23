+++
title = '03 Working with Remotes'
date = 2026-12-19T10:00:00+08:00
description = 'Share commits through a server, and keep up with everyone else.'
categories = ['Tutorial']
tags = ['Git', 'Collaboration']
+++

A remote is another copy of the repository, usually on a server. The first one is called `origin` by convention.

## Connect

```bash
git remote add origin https://example.com/notes.git
git push -u origin main
```

The `-u` option remembers the connection, so later a plain `git push` is enough.

## Stay Up to Date

| Command | Effect |
| --- | --- |
| `git fetch` | Downloads new commits and leaves your files alone |
| `git pull` | Fetches, then merges into the current branch |
| `git push` | Uploads your commits |

### When a Push Is Rejected

Someone else pushed first. Get their work, then try again:

```bash
git pull --rebase
git push
```

With `--rebase`, your commits are placed on top of theirs, which keeps the history in one line.

## Undo Safely

Commits that others already have should not be rewritten. `git revert` adds a new commit that undoes an old one:

```bash
git revert HEAD
```
