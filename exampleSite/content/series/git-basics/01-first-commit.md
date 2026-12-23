+++
title = '01 Your First Commit'
date = 2026-12-15T10:00:00+08:00
description = 'Create a repository, choose what to record, and read the history.'
categories = ['Tutorial']
tags = ['Git', 'Command Line']
+++

A commit is a snapshot of your project with a message that says why it changed.

## Create a Repository

```bash
mkdir notes && cd notes
git init
```

Git keeps its data in the hidden `.git` folder. Everything else in the folder is your working tree.

## The Three Areas

| Area | Holds | Command to move on |
| --- | --- | --- |
| Working tree | Files as you edit them | `git add` |
| Staging area | Changes for the next commit | `git commit` |
| Repository | Every commit so far | |

## Make a Commit

```bash
echo "# Notes" > README.md
git add README.md
git commit -m "Add a readme"
```

### Good Messages

- Say what the change does: "Fix broken link", not "Update file".
- Keep the first line under about 50 characters.
- Explain the reason in the lines below, if it is not obvious.

## Read the History

```bash
git log --oneline
git show HEAD
```

`HEAD` is the commit you are on. Use `git status` at any time to see what has changed since.
