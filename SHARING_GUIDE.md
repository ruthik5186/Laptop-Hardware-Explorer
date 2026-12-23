> Historical checkpoint-001 sharing guide. Current repository handoff and file list are in [README.md](README.md) and [CHECKPOINT.md](CHECKPOINT.md). Statements below about only three files, an old ZIP or no repository publication describe the original session, not current status.

# Sharing storage and continuing across accounts

## What has been saved
PROJECT_BRIEF.md is the original brief. CHECKPOINT.md records the verified handoff status and next steps. This guide explains manual sharing. The ZIP contains these three files, not the Cloud computer, chat history, Git metadata, credentials, or installed software.

Business workspace membership alone does not grant access to this task's filesystem or to external storage. A local /workspace link lets the current user retrieve the deliverable; it is not a team storage invitation. Download the files and place them in a location your teammates can access.

## Option A — shared folder (simplest for the current research stage)
1. In your company's Google Drive, OneDrive, or SharePoint, create a folder called Inside My Laptop. Prefer an organization-owned Shared Drive or SharePoint library when available.
2. Download and extract inside-my-laptop-checkpoint-001.zip, then upload its Inside-My-Laptop-checkpoint-001 folder there.
3. Use the service's Share or Manage access control to invite named colleagues using their work email addresses. Give editors edit access and reviewers view/comment access. Keep access restricted to the intended people or company group.
4. Send colleagues the folder link. Ask one colleague to confirm they can open all three files from their own account.
5. Each colleague downloads the latest brief and checkpoint and uploads them to their own ChatGPT conversation, then pastes the continuation prompt from CHECKPOINT.md. A folder link alone may not let ChatGPT read the files; uploads or an authorized supported connector are needed.
6. After each work session, upload the new deliverables and an updated checkpoint to the canonical folder. Keep numbered checkpoint archives and identify the current one clearly. Avoid simultaneous edits to the same file.

Suggested shared layout:
Inside My Laptop/
  current/                 latest brief, checkpoint, and active documents
  research/                evidence tables, source references, inventory
  architecture/            approved designs and decisions
  assets/                  authorized photos and later 3D models
  checkpoints/             numbered historical ZIP packages

Updates in a personal chat do not automatically update the shared folder. Save and upload them explicitly unless a configured integration performs that action.

## Option B — private GitHub repository (recommended once code starts)
1. Create a private repository named inside-my-laptop in your company's GitHub organization, or use an existing approved repository.
2. Invite colleagues or grant the appropriate organization team access. ChatGPT Business membership does not grant GitHub permissions.
3. Upload the checkpoint files and original brief and commit them. Do not upload the archive as the only working copy; keep the documents individually editable.
4. Each member connects their own authorized GitHub account in their Codex/ChatGPT setup and selects the repository, or works from a local clone. Organization approval may be needed for the connection.
5. Start from the latest shared branch, make changes on a separate branch, and use a pull request for review. Update CHECKPOINT.md in the same change as the work it describes.
6. At each milestone, preserve a commit or tag and record the commit in the next handoff. Push commits to GitHub: a local commit alone is not shared storage.

Large source photos and Blender files can stay in the shared folder with stable references from the repository; choose an asset/versioning approach before adding large binaries.

## What a new session must receive
- Latest PROJECT_BRIEF.md and CHECKPOINT.md.
- All deliverables referenced by the checkpoint, including evidence tables and source records.
- Repository branch/commit or shared-folder version, when available.
- Any owner approvals and decisions made since the prior checkpoint.

This preserves project knowledge and reproducible files. It does not transfer a live Cloud session, running server, or the assistant's private internal state. Environment setup instructions will need to be added when development begins.

## Current sharing status
Files saved in the current Cloud workspace only. No external folder or repository was created, no files were published externally, and no collaborator access was granted as part of this checkpoint.
