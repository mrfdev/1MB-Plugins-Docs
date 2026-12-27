# Boosters

Boosters is the 1MB-CMIAPI replacement for the standalone `1MB-Boosters` project. It provides `/rate` for booster status, admin start/stop control, debug pages, config editing, and PlaceholderAPI output while using the shared 1MB-CMIAPI runtime, config comments, translations, and support metadata.

The existing integration commands remain available alongside the managed mcMMO GUI, presets, queue and scheduler described below:

- Tracks and restores mcMMO `/xprate` boosters.
- Tracks and restores Jobs `/jobs boost` boosters.
- Detects PyroWelcomesPro Points multipliers from its config file.
- Detects an active DiscordChat event multiplier from `plugins/1MB-CMIAPI/DiscordChat/config.yml` and shows it in `/rate` only while the event is active.
- Keeps Points read-only/manual by default until live reload behavior is proven safe.
- Sends subtle per-player active-booster reminders after join, with `/rate reminders` opt-out enabled by default.
- Registers legacy `%onembboosters_*%` placeholders when PlaceholderAPI is installed.
- Accepts legacy permissions `onemb.boosters.rate`, `onemb.boosters.admin`, and `onemb.boosters.debug` for migration.

## Player FAQ

### How do I see which bonuses are active?

Run `/rate`. It shows the supported active boosters, their rates, scope, and remaining time.

### Does one booster increase every reward on the server?

No. Boosters apply to the feature and scope shown in `/rate`, such as Jobs or mcMMO. A booster for one system does not automatically boost the others.

### Are these bonuses permanent?

Timed boosters last for their advertised window. Check `/rate` for what is active now and how much time remains.

### Can I turn off booster reminders?

Use `/rate reminders off`, `/rate reminders on`, or `/rate reminders status`. This changes your reminder preference; it does not end the server’s booster.

## Commands

```text
/rate
/rate status
/rate reminders [on|off|status]
/rate info
/rate help
/rate admin
/rate admin status
/rate admin start <mcmmo|jobs|all> <time> <rate>
/rate admin stop <mcmmo|jobs|all>
/rate admin reload
/rate start <mcmmo|jobs|all> <time> <rate>
/rate stop <mcmmo|jobs|all>
/rate reload
/rate debug
/rate debug status
/rate debug commands [page]
/rate debug permissions [page]
/rate debug placeholders [page]
/rate debug config [page]
/rate debug config <path>
/rate debug config <path> <value>
/rate debug set config <path> <value>
/rate debug toggle <path> [true|false]
/rate debug integrations
/rate debug state
/rate debug raw
/rate debug logs [page]
/rate debug clean logs
/rate debug cleanlogs
/rate debug all
```

## Example Commands

```text
/rate
/rate reminders
/rate reminders off
/rate reminders on
/rate info
/rate admin
/rate admin start all 1h 2
/rate start mcmmo 1h 2
/rate start jobs 30m 2.5
/rate start all 1h 2
/rate stop mcmmo
/rate stop jobs
/rate stop all
/rate debug integrations
/rate debug state
/rate debug logs
/rate debug config features.points.visible
/rate debug config features.points.visible false
/rate debug set config logging.audit-to-console false
/rate debug toggle display.sections.points
```

`/rate admin` is the preferred administration namespace. The existing direct `/rate start`, `/rate stop`, and `/rate reload` forms remain supported for compatibility.

## Permissions

```text
onembcmi.boosters.use
onembcmi.boosters.admin
onembcmi.boosters.debug
```

`onembcmi.boosters.use` also covers toggling your own `/rate reminders` preference.

Legacy compatibility permissions:

```text
onemb.boosters.rate
onemb.boosters.admin
onemb.boosters.debug
```

## Placeholders

Primary 1MB-CMIAPI placeholders:

```text
%onembcmi_boosters.enabled%
%onembcmi_boosters.mcmmo.active%
%onembcmi_boosters.mcmmo.rate%
%onembcmi_boosters.mcmmo.time%
%onembcmi_boosters.mcmmo.timeleft%
%onembcmi_boosters.mcmmo.dependency%
%onembcmi_boosters.jobs.active%
%onembcmi_boosters.jobs.rate%
%onembcmi_boosters.jobs.time%
%onembcmi_boosters.jobs.timeleft%
%onembcmi_boosters.jobs.dependency%
%onembcmi_boosters.points.active%
%onembcmi_boosters.points.rate%
%onembcmi_boosters.points.time%
%onembcmi_boosters.points.timeleft%
%onembcmi_boosters.points.dependency%
%onembcmi_boosters.runtime.recent_actions%
%onembcmi_boosters.runtime.reminder_players%
```

Legacy PlaceholderAPI compatibility placeholders:

```text
%onembboosters_mcmmo_active%
%onembboosters_mcmmo_rate%
%onembboosters_mcmmo_time%
%onembboosters_mcmmo_timeleft%
%onembboosters_jobs_active%
%onembboosters_jobs_rate%
%onembboosters_jobs_time%
%onembboosters_jobs_timeleft%
%onembboosters_points_active%
%onembboosters_points_rate%
%onembboosters_points_time%
%onembboosters_points_timeleft%
```
