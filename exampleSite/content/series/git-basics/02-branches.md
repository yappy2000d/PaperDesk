+++
title = '02 Branches & Merging'
date = 2026-12-17T10:00:00+08:00
description = 'Try an idea on a branch, bring it back, and resolve a conflict.'
categories = ['Tutorial']
tags = ['Git', 'Command Line']
+++

A branch is a movable name for a commit. Creating one is instant and costs almost no space.

## Work on a Branch

```bash
git switch -c new-layout
# edit some files
git commit -am "Try a new layout"
```

The `main` branch stays as it was until you merge.

## Merge It Back

```bash
git switch main
git merge new-layout
git branch -d new-layout
```

If `main` has not changed in the meantime, Git only moves its name forward. Otherwise it creates a merge commit with two parents:

```mermaid
gitGraph
  commit id: "readme"
  branch new-layout
  commit id: "layout"
  checkout main
  commit id: "typo"
  merge new-layout
```

## Resolve a Conflict

When both branches changed the same lines, Git stops and marks them:

```text
<<<<<<< HEAD
Hello
=======
Welcome
>>>>>>> new-layout
```

1. Edit the file so that it reads the way you want, and remove the markers.
2. Run `git add` on the file.
3. Run `git commit` to finish the merge.

To give up and return to the state before the merge, run `git merge --abort`.
