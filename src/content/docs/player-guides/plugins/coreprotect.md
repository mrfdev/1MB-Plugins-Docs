---
title: "1MB-CoreProtect Guide"
description: "Review ore history and mining reports with the tools available to authorized staff."
---

The mining tools extend CoreProtect for authorized staff. Use `/co xray <player>` to see which tools are available. Each tool can be enabled separately.

## Check a mining report

| Example | What to look for |
| --- | --- |
| `/co xray xlu Alex 7` | Review the player's ore and base block totals for the last seven days. |
| `/co xray Alex veins 7d` | Check where the player found individual veins. |
| `/co xray Alex show r:40 t:30m` | Mark recent ore breaks in your view. Clear the markers with `/co xray show clear`. |
| `/co xray Alex suspicion` | Review the current mining score if activity monitoring is enabled. |

## Review an alert

Staff need `onembcmi.coreprotect.history` for alert details. Access to cases is granted separately.

Check the world and time window before comparing results. Look at recorded breaks and the surrounding terrain before drawing conclusions. A score or alert alone cannot establish misconduct. Keep player reports in staff channels.
