---
title: "JoinGuard Guide"
description: "How authorized staff can review a JoinGuard alert in context."
---

JoinGuard gives authorized staff a way to review unusual activity after a player joins. In passive mode it records cases for staff review without penalizing players.

## Reviewing an alert

1. Check the current status with `/joinguard status` and the selected mode with `/joinguard mode`.
2. Use `/joinguard recent` to find the case, then `/joinguard case <id>` to read it.
3. Check what happened in context. A flag by itself is insufficient evidence of misconduct.
4. Use `/joinguard review <id>` to mark an open case reviewed.

Keep case information in staff-only spaces. Players who need help with an alert should contact staff privately.

## Permissions

Use `onembcmi.joinguard.view` for staff access. Alerts, reviews and clearing a case each require their own permission. Reserve administrative controls for the people responsible for server policy.
