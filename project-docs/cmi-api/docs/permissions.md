# Permissions

Permission nodes follow this pattern:

```text
onembcmi.<plugin>.<type>.<specifics>
```

The `/1mblib dashboard` command requires `onembcmi.global.dashboard` plus each section permission. For a basic feature overview add `onembcmi.global.features`. For receipt review add `onembcmi.global.transactions` and grant only the relevant feature admin nodes. Grant `onembcmi.global.explain` separately to staff trusted to inspect online player access. These new permissions default to operators.

Use `global` for shared library commands:

```text
onembcmi.global.guidance
onembcmi.global.use
onembcmi.global.status
onembcmi.global.dashboard
onembcmi.global.explain
onembcmi.global.transactions
onembcmi.global.doctor
onembcmi.global.features
onembcmi.global.storage
onembcmi.global.debug
onembcmi.global.debug.bundle
onembcmi.global.config
onembcmi.global.config.set
onembcmi.global.docs
onembcmi.global.gui
onembcmi.global.rules
onembcmi.global.player
onembcmi.global.validate
onembcmi.global.translations
onembcmi.global.clean.cache
onembcmi.global.clean.playerdata
```

`onembcmi.global.guidance` defaults to `true` and allows only a player's own optional-hint settings and delivery. Other global diagnostic permissions retain their existing defaults. See [Player guidance](player-guidance.md).

`/1mblib colors` uses the existing `onembcmi.global.debug` permission (default: op) for a personal, read-only chat colour preview.

Each feature plugin should have at least:

```text
onembcmi.<plugin>.use
onembcmi.<plugin>.admin
```

The shared dormant lifecycle accepts console, `onembcmi.<plugin>.admin`, or `onembcmi.global.config.set` for `/<plugin-command> debug enable true|false`. Dormant jars remain green in `/plugins`, but player gameplay commands and runtime behavior stay unavailable. Grant the global config-set node only to staff who may change any feature's persisted configuration; otherwise grant the narrower feature admin node.

[Global Chest Finder](plugins/chestfinder.md) keeps inspection grants independent of the admin permission. Each optional flag also requires its own configuration switch.

| Permission | Default | Scope |
| --- | --- | --- |
| `onembcmi.chestfinder.use` | false | Search your own storage. |
| `onembcmi.chestfinder.admin` | op | Use personal search, check status, reload and configure Finder. |
| `onembcmi.chestfinder.inspect` | false | Inspect one online player's eligible storage by material when enabled. |
| `onembcmi.chestfinder.inspect.hoppers` | false | Add `--include-hoppers` to an authorized inspection. |
| `onembcmi.chestfinder.inspect.shopchests` | false | Add `--include-shopchests` to an authorized inspection. |

Chunks:

```text
onembcmi.chunks.use
onembcmi.chunks.admin
```

`onembcmi.chunks.use` defaults to false; `onembcmi.chunks.admin` defaults to op and includes `/chunks admin inspect <player|uuid> [page]`, a read-only view of the latest retained failure and its permission sources. Ordinary users do not need `cmi.command.viewdistance` or `.others`. The feature manages approved numeric `cmi.viewdistance.<number>` preferences through UUID-targeted LuckPerms API operations. See [Chunks](plugins/chunks.md).

Halloween Virus is an Event Hunts module with its own permission prefix. `onembcmi.HalloweenVirus.use` grants player participation; `onembcmi.HalloweenVirus.admin` grants its staff controls. Both and all granular admin children default to false. Grant player access deliberately, and delegate narrower staff permissions using the [Halloween Virus permission table](plugins/halloweenvirus-administration.md#permissions). `/hv debug permissions` shows the running catalog. Individual LuckPerms grants must target the authoritative server UUID; group grants use the intended group id.

Hide and Sheep:

```text
onembcmi.hideandsheep.use
onembcmi.hideandsheep.join
onembcmi.hideandsheep.claim
onembcmi.hideandsheep.admin
```

The first three default to true. The admin node defaults to false and gates preparation, saved setup browsing/saving/loading/replacement/deletion, explicit start/stop, feature activation, debug, participation cleanup, and reward recovery. `/sheep debug cleanup <uuid|player>` accepts that permission or direct console access; `/sheep leave` remains available for self-cleanup even if normal access is revoked. The GUI shows its admin button only with that permission and rechecks it at action time. Saved setup controls also work while dormant; loading never enables or starts the feature. The reserved LuckPerms subgroup `hideandsheep_playing` is an additional temporary membership, with no rank replacement or permission/metadata snapshot. Joining requires it; staff and higher ranks receive the same gameplay restrictions, reinforced by command, compass and teleport guards. See [Hide and Sheep permissions](plugins/hideandsheep.md#permissions) and [fair-play lifecycle](plugins/hideandsheep.md#joining-and-fair-play).

Other feature permission examples:

```text
onembcmi.afkshrine.use
onembcmi.afkshrine.admin
onembcmi.afkshrine.claim
onembcmi.afkshrine.rewards
onembcmi.afkshrine.trade
onembcmi.afkshrine.tools
onembcmi.afkshrine.books
onembcmi.afkshrine.top
onembcmi.afkshrine.style
onembcmi.afkshrine.style.mint
onembcmi.afkshrine.style.twilight
onembcmi.afkshrine.style.ember
onembcmi.afkshrine.style.aurora
onembcmi.afkshrine.style.ocean
onembcmi.afkshrine.style.amethyst
onembcmi.afkshrine.style.blossom
onembcmi.afkshrine.style.frost
onembcmi.afkshrine.style.honey
onembcmi.afkshrine.style.void
onembcmi.afkshrine.style.prism
onembcmi.afkshrine.style.meadow
onembcmi.afkshrine.style.sunrise
onembcmi.afkshrine.style.coral
onembcmi.afkshrine.style.lagoon
onembcmi.afkshrine.style.lavender
onembcmi.afkshrine.style.copper
onembcmi.afkshrine.style.emerald
onembcmi.afkshrine.style.sapphire
onembcmi.afkshrine.style.pearl
onembcmi.afkshrine.style.dusk
onembcmi.afkshrine.style.lantern
onembcmi.afkshrine.style.cherry
onembcmi.afkshrine.style.storm
onembcmi.afkshrine.style.echo
onembcmi.afkshrine.style.*
onembcmi.afkshrine.preview
onembcmi.afkshrine.admin.debug
onembcmi.afkshrine.admin.check
onembcmi.afkshrine.admin.report
onembcmi.afkshrine.admin.journal
onembcmi.afkshrine.admin.capture
onembcmi.afkshrine.admin.suspicious
onembcmi.afkshrine.admin.audit
onembcmi.afkshrine.admin.recent
onembcmi.afkshrine.admin.inspect
onembcmi.afkshrine.admin.list
onembcmi.afkshrine.admin.stop
onembcmi.afkshrine.admin.dump
onembcmi.afkshrine.admin.reload
onembcmi.recordingmode.use
onembcmi.recordingmode.set
onembcmi.recordingmode.admin
onembcmi.recordingmode.admin.inspect
onembcmi.recordingmode.admin.reset
onembcmi.recordingmode.admin.reload
onembcmi.tpauto.use
onembcmi.tpauto.status
onembcmi.tpauto.admin
onembcmi.tpauto.admin.inspect
onembcmi.tpauto.admin.set
onembcmi.tpauto.admin.reset
onembcmi.tpauto.admin.reload
onembcmi.sellstreaks.use
onembcmi.sellstreaks.goals
onembcmi.sellstreaks.top
onembcmi.sellstreaks.admin
onembcmi.sellstreaks.admin.setgoal
onembcmi.sellstreaks.admin.reload
onembcmi.scheduledtips.use
onembcmi.scheduledtips.toggle
onembcmi.scheduledtips.dismiss
onembcmi.scheduledtips.admin
onembcmi.scheduledtips.admin.broadcast
onembcmi.scheduledtips.admin.reset
onembcmi.scheduledtips.admin.reload
onembcmi.scheduledtips.admin.reconcile
onembcmi.visit.use
onembcmi.visit.set
onembcmi.visit.list
onembcmi.visit.arrival
onembcmi.visit.arrival.title
onembcmi.visit.arrival.particles
onembcmi.visit.arrival.sound
onembcmi.visit.admin
onembcmi.visit.admin.inspect
onembcmi.visit.admin.delete
onembcmi.visit.admin.sync
onembcmi.visit.admin.reload
onembcmi.passportdiscovery.use
onembcmi.passportdiscovery.top
onembcmi.passportdiscovery.admin
onembcmi.passportdiscovery.admin.inspect
onembcmi.passportdiscovery.admin.reset
onembcmi.passportdiscovery.admin.reload
onembcmi.socialgatherings.use
onembcmi.socialgatherings.toggle
onembcmi.socialgatherings.invite
onembcmi.socialgatherings.admin
onembcmi.socialgatherings.admin.trigger
onembcmi.socialgatherings.admin.reload
onembcmi.journeymap.use
onembcmi.journeymap.milestones
onembcmi.journeymap.rewards
onembcmi.journeymap.claim
onembcmi.journeymap.admin
onembcmi.journeymap.admin.reload
onembcmi.kitstreaks.use
onembcmi.kitstreaks.calendar
onembcmi.kitstreaks.rewards
onembcmi.kitstreaks.claim
onembcmi.kitstreaks.top
onembcmi.kitstreaks.admin
onembcmi.kitstreaks.admin.reset
onembcmi.kitstreaks.admin.reload
onembcmi.nick.use
onembcmi.nick.set
onembcmi.nick.bio
onembcmi.nick.rate
onembcmi.nick.share
onembcmi.nick.realname
onembcmi.nick.admin
onembcmi.nick.admin.inspect
onembcmi.nick.admin.reset
onembcmi.nick.admin.review
onembcmi.nick.admin.reload
onembcmi.nick.bypass.cooldown
onembcmi.nick.bypass.related
onembcmi.nick.style.unique.winter_star
onembcmi.nick.style.unique.halloween_glow
onembcmi.nick.style.unique.valentine_heart
onembcmi.nick.style.group.player
onembcmi.nick.style.group.member
onembcmi.nick.style.group.boosted
onembcmi.nick.style.group.builder
onembcmi.nick.style.group.rogue
onembcmi.nick.style.group.epic
onembcmi.nick.style.milestone.playtime_10
onembcmi.nick.style.milestone.playtime_50
onembcmi.nick.style.milestone.jobs_100
onembcmi.nick.style.milestone.mcmmo_500
onembcmi.nick.style.milestone.pyrofishing_100
onembcmi.nick.style.milestone.pyromining_100
onembcmi.nick.style.milestone.pyrofarming_100
onembcmi.nick.style.milestone.all_skills_1000
onembcmi.lavaboots.use
onembcmi.lavaboots.admin
onembcmi.lavaboots.give
onembcmi.lavaboots.gui
onembcmi.lavaboots.inspect
onembcmi.lavaboots.toggle
onembcmi.lavaboots.reload
onembcmi.lavaboots.debug
onembcmi.spawners.use
onembcmi.spawners.progress
onembcmi.spawners.buy
onembcmi.spawners.pickaxe
onembcmi.spawners.sell
onembcmi.spawners.admin
onembcmi.spawners.reload
onembcmi.spawners.give
onembcmi.spawners.gui
onembcmi.spawners.setup
onembcmi.spawners.debug
onembcmi.spawners.restricted
onembcmi.forage.use
onembcmi.forage.shop
onembcmi.forage.stats
onembcmi.forage.camp
onembcmi.forage.admin
onembcmi.forage.camps.regions
onembcmi.forage.give
onembcmi.forage.inspect
onembcmi.forage.reload
onembcmi.forage.debug
onembcmi.emotemenu.use
onembcmi.emotemenu.search
onembcmi.emotemenu.run
onembcmi.emotemenu.admin
onembcmi.emotemenu.admin.aliases
onembcmi.emotemenu.admin.toggle
onembcmi.emotemenu.admin.config
onembcmi.emotemenu.admin.set
onembcmi.emotemenu.admin.debug
onembcmi.emotemenu.admin.reload
onembcmi.pvptoggle.use
onembcmi.pvptoggle.others
onembcmi.pvptoggle.others.set
onembcmi.pvptoggle.bypass
onembcmi.pvptoggle.reload
onembcmi.pvptoggle.admin
pvptoggle.allow
pvptoggle.others
pvptoggle.others.set
pvptoggle.bypass
pvptoggle.reload
onembcmi.boosters.use
onembcmi.boosters.admin
onembcmi.boosters.debug
onemb.boosters.rate
onemb.boosters.admin
onemb.boosters.debug
onembcmi.namemc.use
onembcmi.namemc.verify
onembcmi.namemc.status
onembcmi.namemc.admin
onembcmi.namemc.reload
onembcmi.namemc.reward
onembcmi.namemc.livecheck
onembnamemc.use
onembnamemc.verify
onembnamemc.admin
onembnamemc.verified
pluginversions.*
pluginversions.help
pluginversions.list
pluginversions.depend
pluginversions.gate
pluginversions.reload
pluginversions.debug
pluginversions.config
pluginversions.set
pluginversions.export
pluginversions.url.*
pluginversions.url.list
pluginversions.url.add
pluginversions.url.del
onembcmi.exchange.admin
onembcmi.exchange.<tradeId>
onembcmi.exchange.completed.<tradeId>
onembcmi.votetokens.use
onembcmi.votetokens.trade
onembcmi.votetokens.progress
onembcmi.votetokens.tools
onembcmi.votetokens.admin
onembcmi.votetokens.admin.reload
onembcmi.votetokens.admin.inspect
onembcmi.votetokens.admin.migrate
onembcmi.votetokens.admin.import
onembcmi.votetokens.admin.create
onembcmi.votetokens.admin.capture
onembcmi.votetokens.admin.certify
onembcmi.votetokens.admin.response
onembcmi.discordchat.use
onembcmi.discordchat.rewards
onembcmi.discordchat.tools
onembcmi.discordchat.optout
onembcmi.discordchat.admin
onembcmi.discordchat.admin.check
onembcmi.discordchat.admin.inspect
onembcmi.discordchat.admin.export
onembcmi.discordchat.admin.archive
onembcmi.discordchat.admin.event
onembcmi.discordchat.admin.award
onembcmi.discordchat.admin.points
onembcmi.discordchat.admin.transactions
onembcmi.discordchat.admin.reset
onembcmi.discordchat.admin.reload
onembcmi.discordchat.admin.smoke
onembcmi.discordchat.admin.debug
onembcmi.discordchat.cosmetic.prefix.<preset>
onembcmi.discordchat.cosmetic.suffix.<preset>
onembcmi.gametypes.use
onembcmi.gametypes.menu
onembcmi.gametypes.admin
onembcmi.gametypes.admin.reload
onembcmi.gametypes.admin.debug
onembcmi.bentobox.use
onembcmi.bentobox.expand
onembcmi.bentobox.admin
onembcmi.bentobox.admin.debug
onembcmi.bentobox.admin.reload
onembcmi.birthdaylanterns.use
onembcmi.birthdaylanterns.set
onembcmi.birthdaylanterns.claim
onembcmi.birthdaylanterns.guestbook
onembcmi.birthdaylanterns.admin
onembcmi.birthdaylanterns.admin.inspect
onembcmi.birthdaylanterns.admin.give
onembcmi.birthdaylanterns.admin.reset
onembcmi.birthdaylanterns.admin.reload
onembcmi.menu.use
onembcmi.menu.status
onembcmi.menu.admin
onembcmi.menu.admin.open
onembcmi.menu.admin.reload
onembcmi.menu.admin.debug
onembcmi.placeholders.admin
onembcmi.onembplaceholders.use
onembcmi.onembplaceholders.admin
onembcmi.onembplaceholders.view
onembcmi.onembplaceholders.edit
onembcmi.onembplaceholders.reload
onembcmi.onembplaceholders.search
onembcmi.onembplaceholders.backup
onembcmi.onembplaceholders.debug
onemb.placeholders.*
onemb.placeholders.admin
onemb.placeholders.view
onemb.placeholders.edit
onemb.placeholders.reload
onemb.placeholders.search
onemb.placeholders.backup
onemb.placeholders.debug
onembcmi.mobhat.use
onembcmi.mobhat.preview
onembcmi.mobhat.wear
onembcmi.mobhat.target
onembcmi.mobhat.remove
onembcmi.mobhat.position
onembcmi.mobhat.position.experimental
onembcmi.mobhat.alias.hatmob
onembcmi.mobhat.mob.*
onembcmi.mobhat.mob.rabbit
onembcmi.mobhat.mob.armadillo
onembcmi.mobhat.mob.frog
onembcmi.mobhat.mob.turtle
onembcmi.mobhat.mob.bat
onembcmi.mobhat.mob.fox
onembcmi.mobhat.mob.cat
onembcmi.mobhat.world.*
onembcmi.mobhat.world.wilderness
onembcmi.mobhat.admin
onembcmi.todo.use
onembcmi.todo.add
onembcmi.todo.edit
onembcmi.todo.list
onembcmi.todo.complete
onembcmi.todo.remove
onembcmi.todo.clear
onembcmi.todo.search
onembcmi.todo.share
onembcmi.todo.cooldown.bypass
onembcmi.todo.limit.50
onembcmi.todo.limit.250
onembcmi.todo.admin
onembcmi.todo.admin.inspect
onembcmi.todo.admin.purge
onembcmi.todo.admin.reset
onembcmi.todo.admin.reload
onembcmi.refer.use
onembcmi.refer.start
onembcmi.refer.verify
onembcmi.refer.status
onembcmi.refer.cancel
onembcmi.refer.deny
onembcmi.refer.admin
onembcmi.refer.admin.inspect
onembcmi.refer.admin.reset
onembcmi.refer.admin.reload
onembcmi.staffcenter.use
onembcmi.staffcenter.inspect
onembcmi.staffcenter.view.location
onembcmi.staffcenter.view.economy
onembcmi.staffcenter.view.moderation
onembcmi.staffcenter.view.homes
onembcmi.staffcenter.admin
onembcmi.staffcenter.admin.reload
onembcmi.profile.use
onembcmi.profile.lookup
onembcmi.profile.client
onembcmi.profile.alerts.client
onembcmi.profile.view.ip
onembcmi.profile.export
onembcmi.profile.bans
onembcmi.profile.add
onembcmi.profile.admin
onembcmi.profile.admin.reload
onembcmi.contentguard.admin
onembcmi.filterlab.use
onembcmi.filterlab.test
onembcmi.filterlab.rules
onembcmi.filterlab.admin
onembcmi.filterlab.admin.reload
onembcmi.filterguard.use
onembcmi.filterguard.test
onembcmi.filterguard.recent
onembcmi.filterguard.rules
onembcmi.filterguard.alert
onembcmi.filterguard.admin
onembcmi.filterguard.admin.reload
onembcmi.warninglens.use
onembcmi.warninglens.inspect
onembcmi.warninglens.recent
onembcmi.warninglens.view.reasons
onembcmi.warninglens.admin
onembcmi.warninglens.admin.reload
onembcmi.teammsg.admin
onembcmiapi.notablemsg
onembcmiapi.notablemsg.admin
onembcmi.notablemsg.admin
cmi.command.staffmsg
onembcmi.staffmsg.admin
onembcmi.cmdcostdashboard.use
onembcmi.cmdcostdashboard.view
onembcmi.cmdcostdashboard.simulate
onembcmi.cmdcostdashboard.report
onembcmi.cmdcostdashboard.admin
onembcmi.cmdcostdashboard.admin.reload
onembcmi.cmiconfig.use
onembcmi.cmiconfig.view
onembcmi.cmiconfig.toggle
onembcmi.cmiconfig.reload
onembcmi.cmiconfig.admin
onembcmi.cmiconfig.admin.reload
onembcmi.consolenoiserouter.use
onembcmi.consolenoiserouter.admin
onembcmi.consolenoiserouter.admin.reload
onembcmi.consolenoiserouter.view
onembcmi.consolenoiserouter.dump
onembcmi.economyguardian.use
onembcmi.economyguardian.view
onembcmi.economyguardian.admin
onembcmi.economyguardian.admin.reload
onembcmi.servercheck.use
onembcmi.servercheck.admin
onembcmi.startupdoctor.use
onembcmi.startupdoctor.report
onembcmi.startupdoctor.dump
onembcmi.startupdoctor.admin
onembcmi.startupdoctor.admin.reload
onembcmi.updatesmoke.use
onembcmi.updatesmoke.run
onembcmi.updatesmoke.report
onembcmi.updatesmoke.admin
onembcmi.updatesmoke.admin.reload
onembcmi.potions.admin
onembcmi.potions.give
onembcmi.potions.bundle
onembcmi.potions.set
onembcmi.potions.toggle
onembcmi.potions.inspect
onembcmi.potions.reload
onembcmi.potions.debug
onembcmi.upgrade.admin
onembcmi.upgrade.notify
onembcmi.upgrade.gui
onembcmi.upgrade.inspect
onembcmi.upgrade.simulate
onembcmi.upgrade.apply
onembcmi.upgrade.reload
onembcmi.upgrade.debug
onembcmi.upgrade.test
onembcmi.endcrystals.use
onembcmi.endcrystals.admin
onembcmi.endcrystals.debug
onembcmi.endcrystals.reload
onembcmi.endcrystals.toggle
onembcmi.endcrystals.config
onembcmi.endcrystals.set
onembcmi.endcrystals.break
onembendcrystals.admin
onembendcrystals.debug
onembendcrystals.reload
onembendcrystals.toggle
onembendcrystals.break
onembcmi.antifire.use
onembcmi.antifire.admin
onembcmi.antifire.debug
onembcmi.antifire.reload
onembcmi.antifire.toggle
onembantifire.admin
onembantifire.debug
onembantifire.reload
onembantifire.toggle
onembcmi.worldsnapshot.use
onembcmi.worldsnapshot.capture
onembcmi.worldsnapshot.view
onembcmi.worldsnapshot.diff
onembcmi.worldsnapshot.dump
onembcmi.worldsnapshot.admin.reload
onembcmi.sparkreviewer.use
onembcmi.sparkreviewer.review
onembcmi.sparkreviewer.capture
onembcmi.sparkreviewer.compare
onembcmi.sparkreviewer.spark
onembcmi.sparkreviewer.dump
onembcmi.sparkreviewer.admin
onembcmi.sparkreviewer.admin.reload
onembcmi.hoppers.use
onembcmi.hoppers.scan
onembcmi.hoppers.track
onembcmi.hoppers.watch
onembcmi.hoppers.trigger
onembcmi.hoppers.baseline
onembcmi.hoppers.spark
onembcmi.hoppers.notes
onembcmi.hoppers.dump
onembcmi.hoppers.admin
onembcmi.hoppers.admin.reload
onembcmi.diagnostics.use
onembcmi.diagnostics.view
onembcmi.diagnostics.dump
onembcmi.diagnostics.admin
onembcmi.diagnostics.admin.reload
onembcmi.schedulercheck.admin
onembcmi.schedulercheck.check
onembcmi.schedulercheck.explain
onembcmi.schedulercheck.export
onembcmi.schedulercheck.list
onembcmi.schedulercheck.set
onembcmi.schedulercheck.fix
onembcmi.schedulercheck.create
onembcmi.schedulercheck.debug
onembcmi.eventrecorder.use
onembcmi.eventrecorder.view
onembcmi.eventrecorder.dump
onembcmi.eventrecorder.admin
onembcmi.eventrecorder.admin.reload
onembcmi.eventrecorder.record
onembcmi.bedrockchatbridge.admin
onembcmi.nosplitlines.use
onembcmi.nosplitlines.inspect
onembcmi.nosplitlines.reload
onembcmi.nosplitlines.admin
onembcmi.cmiprobe.use
onembcmi.cmiprobe.managers
onembcmi.cmiprobe.firecheck
onembcmi.cmiprobe.command
onembcmi.cmiprobe.report
onembcmi.cmiprobe.admin.reload
onembcmi.permissionprobe.use
onembcmi.permissionprobe.admin
onembcmi.permissionprobe.admin.reload
onembcmi.cmidb.manage
onembcmi.cmidb.view
onembcmi.cmidb.admin
onembcmi.cmidb.admin.reload
onembcmi.placeholderprobe.use
onembcmi.placeholderprobe.parse
onembcmi.placeholderprobe.view
onembcmi.placeholderprobe.dump
onembcmi.placeholderprobe.admin
onembcmi.placeholderprobe.admin.reload
onembcmi.cmiplaceholders.use
onembcmi.cmiplaceholders.check
onembcmi.cmiplaceholders.view
onembcmi.cmiplaceholders.example
onembcmi.cmiplaceholders.admin.reload
onembcmi.warpaudit.use
onembcmi.warpaudit.scan
onembcmi.warpaudit.view
onembcmi.warpaudit.dump
onembcmi.warpaudit.admin
onembcmi.warpaudit.admin.reload
onembcmi.worthaudit.admin
onembcmi.worthdrift.use
onembcmi.worthdrift.view
onembcmi.worthdrift.report
onembcmi.worthdrift.fix
onembcmi.worthdrift.ignore
onembcmi.worthdrift.admin
onembcmi.worthdrift.admin.reload
onembcmi.worthhelper.use
onembcmi.worthhelper.scan
onembcmi.worthhelper.view
onembcmi.worthhelper.export
onembcmi.worthhelper.admin
onembcmi.worthhelper.admin.reload
onembcmi.placeholderhealth.admin
onembcmi.placeholderhealth.check
onembcmi.placeholderhealth.list
onembcmi.placeholderhealth.export
onembcmi.placeholderhealth.reload
onembcmi.placeholderhealth.debug
```

The Hoppers and SparkReviewer modules in ServerCheck retain their own permissions for canonical and compatibility commands. Normal players receive no default Hoppers access; grant `onembcmi.hoppers.admin` for full owner/admin use, or grant `onembcmi.hoppers.scan`, `onembcmi.hoppers.track`, `onembcmi.hoppers.watch`, `onembcmi.hoppers.trigger`, and `onembcmi.hoppers.baseline` to designated TPS-drop reviewers. `onembcmi.hoppers.scan` covers passive report pages such as risk, regions, world/chunk/player scopes, storage-chain probes, container saturation, material histograms, hopper minecarts, redstone context, chunk tickets, report comparison, MFM presets, dependency health, config drift, hotspot history, emergency guidance, and safe checklists. `onembcmi.hoppers.watch`, `onembcmi.hoppers.trigger`, and `onembcmi.hoppers.baseline` remain read-only. `onembcmi.hoppers.spark` controls managed Spark profiling. Grant it only to trusted admins. `onembcmi.hoppers.notes` writes report notes and Spark URL attachments into cache. SparkReviewer profiling requires `onembcmi.sparkreviewer.spark`. Host module administration uses `onembcmi.servercheck.admin`.

BedrockChatBridge exposes only `onembcmi.bedrockchatbridge.admin`, which defaults false. It permits the shared `/bedrockchatbridge debug` diagnostics, config editing, and live enable/dormant control. Normal players need no bridge permission: eligible chat is selected exclusively through Floodgate's sender UUID check. Console and `onembcmi.global.config.set` retain the shared lifecycle override.

Diagnostics is owner-only removable debug tooling. Grant `onembcmi.diagnostics.use` for `/_diagnostics status`, `onembcmi.diagnostics.view` for `/_diagnostics recent` and `/_diagnostics files`, and `onembcmi.diagnostics.dump` to write point-in-time support snapshots. `onembcmi.diagnostics.admin` unlocks shared debug pages, and `onembcmi.diagnostics.admin.reload` reloads the probe config. Normal players should not receive any Diagnostics nodes. All Diagnostics permission defaults are `false`, so operator status alone does not unlock the in-game command. Console can run `_diagnostics` without a permission lock.

ServerCheck keeps module permissions on both its canonical and compatibility routes. `onembcmi.servercheck.use` grants the combined status view. `onembcmi.servercheck.admin` grants host diagnostics and maintenance.

WorldSnapshot uses its existing `onembcmi.worldsnapshot.*` permissions on `/servercheck worlds`, `/worldsnapshot`, `/wsnapshot`, and `/wrules`. The `capture`, `view`, `diff`, and `dump` nodes each grant their respective action. The host's module enable switch requires `onembcmi.servercheck.admin`.

WorthAudit keeps the WorthHelper and WorthDrift module grants. Grant the relevant module's `use` node and the individual action nodes to economy reviewers. `onembcmi.worthdrift.fix` allows shop previews and saving audit exceptions. `onembcmi.worthaudit.admin` covers host reload and shared diagnostics. Suggested CMI worth changes are review text.

Placeholders keeps the Provider, Catalog, Probe, and Health permission namespaces compatible inside one jar. Grant `onembcmi.placeholders.admin` to owner-level staff who may inspect and toggle every module and use every module operation. Existing narrower grants under `onembcmi.onembplaceholders.*`, `onembcmi.cmiplaceholders.*`, `onembcmi.placeholderprobe.*`, and `onembcmi.placeholderhealth.*` continue to work.

The Health module is owner-facing and read-only. Grant `onembcmi.placeholderhealth.check` to trusted admins who may run the configured placeholder sample set, `onembcmi.placeholderhealth.list` to view configured sample ids, and `onembcmi.placeholderhealth.export` to write Markdown reports under the plugin data folder. `onembcmi.placeholderhealth.reload` reloads the health sample config. `onembcmi.placeholderhealth.admin` includes all child nodes, but defaults to false so operator status alone does not receive it from plugin.yml defaults.

Potions is locked by default. Grant `onembcmi.potions.admin` explicitly in LuckPerms to owner-level staff who may create and tune event potions; operator status alone does not receive the permission from plugin.yml defaults. Direct console can run the non-GUI management commands. `onembcmi.potions.bundle` covers full collection bundle generation from configured collection metadata. Players do not need a permission for `/potions`, which only shows safe held-item details for a Potions event item. Generated items carry PDC identity and snapshotted drink costs, and disabled ids are blocked by the plugin while it is installed.

LavaBoots grants `onembcmi.lavaboots.use` to players by default so they can inspect boots they are wearing, holding, or carrying with `/lavaboots`. Admin creation and item retirement are locked by default: grant `onembcmi.lavaboots.give` for event item creation, `onembcmi.lavaboots.gui` for the in-game builder, `onembcmi.lavaboots.toggle` for disabling or re-enabling generated item ids, and `onembcmi.lavaboots.debug` for PDC inspection. `onembcmi.lavaboots.admin` includes all LavaBoots admin nodes, but defaults to false so operator status alone does not receive it from plugin.yml defaults. Direct console can run the admin non-GUI commands.

Spawners grants `onembcmi.spawners.use`, `onembcmi.spawners.progress`, and `onembcmi.spawners.buy` to players by default so `/spawners` can open the shop, show yearly event collection progress, and buy only the CMI spawner types their group already unlocks. The actual spawner gates are CMI permissions such as `cmi.placespawner.rabbit` and `cmi.dropspawner.rabbit`. `onembcmi.spawners.sell` and `onembcmi.spawners.pickaxe` default to true but their sections are disabled by config until the server owner enables them. Admin give, setup export, admin GUI/editor, reload, and debug permissions default to false. `onembcmi.spawners.gui` covers the in-game admin editor plus safe console config helpers for disabling ids, setting price overrides, moving spawners between categories, changing category prices, and managing future friendly tiers. `onembcmi.spawners.restricted` also defaults to false and is separate from the admin parent for boss or extreme-risk spawner visibility.

Collect grants `onembcmi.collect.use`, `onembcmi.collect.submit`, `onembcmi.collect.stats`, `onembcmi.collect.leaderboard`, and `onembcmi.collect.rewards` to players by default so `/collect` can open the event GUI, submit configured weekly untouched vanilla items, trigger capped virtual Lucky Find rolls from valid submissions, view standings/personal bests/community progress/Hall of Fame archives, claim earned participation, milestone, and top-10 rewards, and trade duplicate Collect reward keepsakes through `/collect exchange`. Modified stacks with names, lore, damage, enchantments, custom model data, PDC, or other item meta are ignored. Duplicate reward exchange only accepts PDC-marked Collect rewards from the active event and preserves one copy of each claim id. Admin permissions default to false. Grant `onembcmi.collect.test` for debug event/week/day/date controls and forced scavenger testing, `onembcmi.collect.feed` for manually running passive Discord feed/scavenger checks, `onembcmi.collect.inspect` for reviewing stored player event data, `onembcmi.collect.reset` for clearing one player's event data, `onembcmi.collect.reload` for reloading `config.yml`, `events.yml`, and `rewards.yml`, and `onembcmi.collect.report` for exporting Discord-friendly markdown event reports after an event. Reward/submission/scavenger/Discord feed command hooks are controlled by config allowed-prefix lists and are dispatched from direct server console only, never RCON.

CoconutHunt grants `onembcmi.CoconutHunt.use`, `onembcmi.CoconutHunt.progress`, `onembcmi.CoconutHunt.rewards`, `onembcmi.CoconutHunt.claim`, and `onembcmi.CoconutHunt.shop` to players by default so `/coconut` can show Summer progress, historical editions, eligible claims, and configured offers. The same jar grants the equivalent `onembcmi.GhostHunt.use`, `.progress`, `.rewards`, `.claim`, and `.shop` nodes by default for `/ghosthunt`; `.use` also covers history, help, discovery, and `/ghosthunt effects full|reduced|off`. `onembcmi.GhostHunt.hint` separately defaults true and permits the cooldown-protected `/ghosthunt hint` direction/distance response; it never reveals ids or coordinates. `/ghosthunt` is the public plugin command; the separate CMI `/ghost` emote alias remains unchanged. Setup, discovery, hints, and proximity visuals remain restricted to the active production event's worlds/regions unless isolated debug mode explicitly allows any world. Disabling one theme stops participation, discovery, effects, its visit action, and its shop. Read-only UI/history and already-earned claims remain available only when that edition is `ACTIVE` or `CLAIMING` and has an immutable snapshot; upcoming or unsnapshotted editions are blocked.

Both `onembcmi.CoconutHunt.admin` and `onembcmi.GhostHunt.admin` default false, including for operators. Their existing children also default false; the new `onembcmi.GhostHunt.admin.points` is the exception and defaults to operators. It permits only `/ghosthunt admin points add <online-player-or-uuid> <1-1000000>` for the selected Ghost edition, with a locally resolved online server UUID and durable save acknowledgement. Themed children are `.admin.reload`, `.admin.debug`, `.admin.event`, `.admin.coconut` or `.admin.ghost`, `.admin.inspect`, `.admin.rewards`, `.admin.reset`, and `.admin.report`; they cover the matching theme's reload, debug clock/count, per-hunt enabled switch, lifecycle/snapshot, setup registry, player review/regrant, guarded reward recovery, reset, and report actions. `/coconut admin enabled` and `/ghosthunt admin enabled` require the matching `.admin.event` node and affect only that hunt. The inspect node includes read-only per-day snapshot comparison and reward/transaction diagnostics plus a revalidated CMI mail action for a player's still-missing location. The dedicated `onembcmi.GhostHunt.admin.rewards` node defaults false and is required for `/ghosthunt admin rewards retry <online-player> <reward-id> [--force-confirm]`; it retries only eligible unresolved Halloween CMI kit receipts and cannot replay finalized deliveries. Grant `onembcmi.Hunt.admin.event` for canonical `/hunt admin event list|status|activate` access; either themed `.admin.event` also authorizes that flow. Event-wide reset cannot target production and preserves registered heads, configuration, and unrelated shared playerdata. Child permissions work independently without the parent; direct server console remains trusted for non-player admin actions. Every configured command list is checked against narrow allowed prefixes before a claim or purchase is persisted, and no command is supplied by a player.

The aggregate `onembcmi.Hunt.admin` node and its children default false. `onembcmi.Hunt.admin.reload` controls `/hunt admin reload`, which reloads the Event Hunts host plus all three modules; `onembcmi.Hunt.admin.status` controls the aggregate `/hunt admin status` and `/hunt debug status` view; `onembcmi.Hunt.admin.preflight` controls the read-only `/hunt admin preflight [all|coconut|ghost|doors]` readiness report; `onembcmi.Hunt.admin.modules` controls `/hunt admin modules` plus `/hunt admin module <id> <on|off>`. Preflight is also trusted from direct server console, runs module checks sequentially, and cannot activate, reload, repair, migrate, claim, or persist changes. Door players receive `onembcmi.DoorHunt.use` by default; it explicitly grants the transition-compatible `totdoors.play` and `totdoors.command.info|hint|stats|journal|quests|rewards` nodes. The `rewards` node covers the Doors-only Treat Bag, direct milestone claims and `/doors trade`; these actions grant no player kit permission. Candy-trade staff controls reuse `totdoors.admin.rewards.view` for status, `.preflight` for checks and `.configure` for enable/price/kit/season changes. Canonical Door admin permissions are under `onembcmi.DoorHunt.admin.*`, default false, and grant their exact `totdoors.admin.*` counterparts. `onembcmi.DoorHunt.admin.migrate` maps to `totdoors.admin.migrate` for the dry-run/confirm importer. The complete unshortened legacy permission catalogue remains documented and contract-tested in [Door Hunt administration](plugins/doors-administration.md). The legacy `totdoors.admin` aggregate retains operator compatibility for the transition release; new canonical admin nodes do not grant themselves to operators.

Wiki Assistant grants `onembcmi.wiki.use` to players by default for `/wiki`, safe local questions, short-lived ambiguity choices, fixed-host Wiki search fallback, and the player's own memory-only recent list. `onembcmi.wiki.bypass-player-cooldown` defaults false and bypasses only the per-player command delay; it never bypasses remote policy or upstream safety limits. `onembcmi.wiki.admin` defaults false and grants read-only status, lookup, cache inspection/dry-run pruning, alias listing, passive wishlist top/stats/inspection/dry-run pruning, knowledge validation/reload, policy status, reload, and redacted debug output. `onembcmi.wiki.owner` also defaults false, including for operators, implies read-only admin access in code, and is required for confirmed refresh/invalidation/pruning, alias mutation, owner-verified wishlist URL resolution, wishlist review-state changes/confirmed pruning, and remote-test operations. Direct console is trusted for Wiki administration. No Wiki node enables original-query history, names/UUID/IP storage, guessed article URLs, remote search, response-body logging, content-to-LLM, or a real provider in this release. The optional passive wishlist stores only normalized unresolved topics, aggregate counts, timestamps, status, validated catalog hints, and query-specific opaque HMAC fingerprints.

AFKShrine grants `onembcmi.afkshrine.use`, `onembcmi.afkshrine.claim`, `onembcmi.afkshrine.rewards`, `onembcmi.afkshrine.trade`, `onembcmi.afkshrine.tools`, `onembcmi.afkshrine.top`, and `onembcmi.afkshrine.style` to players by Bukkit default so the public feature can show status, claim pending AFKShrine tokens, view/trade configured rewards, open the captured-token tools preview, use leaderboards, view seasonal/community progress, open the collection album, and select only unlocked presets. Servers that keep upgrades in beta should explicitly deny `onembcmi.afkshrine.tools` to their normal group. `onembcmi.afkshrine.books` defaults to false and independently grants only the lore-book category, `/afkshrine books`, lore-book previews, and final lore-book confirmations; it does not expose spear, shield, or other tool actions. Holders of `.tools` continue to inherit functional access to lore books without needing the extra node. `/afkshrine rewards` and `/afkshrine trade <reward>` show read-only reward readiness details before `confirm` spends claimed tokens, including claimed trade balance, pending tokens, missing tokens, one-time/repeatable state, already-claimed one-time rewards, disabled command rows, and command count. `/afkshrine trade` without a reward id opens the rewards overview. `/afkshrine tools claim <action>` and `/afkshrine books claim <action>` follow the same preview-first pattern before `confirm` consumes exact captured AFKShrine items such as the AFK Shrine Token. `/afkshrine milestones` uses the existing `use` permission and teaches players which time, biome, safety, risk, adventure, weather, seasonal, dimension pilgrim, collection album, normal streak, and Rested Return claim-streak goals exist, how they are earned, and which repeat rule is active. `/afkshrine album` uses that same permission and shows read-only collected/open milestone entries with repeat counts, reset windows, and saved-history entries; `/afkshrine resets` uses it too and explains which daily, weekly, monthly, lifetime, ready, used, inactive, or complete goals can create pending tokens. Weather quest sets, seasonal quest sets, always-available shrine quests, weekly biome circuits, monthly biome wanderer goals, collection-set rewards, claim-based Rested Return streaks, community milestone celebrations, rested bonus state, no-repeat zone history, danger-score candidate calculations, and tiny bed-rest rewards are config-backed and use the existing player flow. Rare preset unlocks remain staff-configured through optional `hooks.progress.specific` LuckPerms commands and exact style nodes such as `onembcmi.afkshrine.style.lantern`, `.aurora`, `.prism`, or `.echo`. Bed rest still requires `onembcmi.afkshrine.use`, uses very low caps by default, and skips the normal full AFK reward path while the player is sleeping. AFK progress recovery is config-backed and uses playerdata markers rather than extra permissions. `onembcmi.afkshrine.preview` defaults to false and gates `/afkshrine preview`, preview tab completion, preview help entries, and preview links in `/afkshrine presets`. Non-default preset nodes such as `onembcmi.afkshrine.style.mint`, `.aurora`, `.prism`, `.sunrise`, and `.storm` also default to false; grant exact style nodes or `onembcmi.afkshrine.style.*` when staff intentionally unlocks visual tiers. Staff live-readiness and passive exports use `onembcmi.afkshrine.admin.check`, `onembcmi.afkshrine.admin.report`, and `onembcmi.afkshrine.admin.journal`; monthly journals are read-only exports built from audit logs for balancing/support review. Captured item setup uses `onembcmi.afkshrine.admin.capture`; repeated-zone review uses `onembcmi.afkshrine.admin.suspicious`; per-player persistent state review uses `onembcmi.afkshrine.admin.audit`. Bounded live-test grants use `onembcmi.afkshrine.admin.debug`; they are audited separately and never count as organic AFK progress.

MobHat grants `onembcmi.mobhat.use` by default for status, help, info, and list output. `onembcmi.mobhat.preview` defaults to false and gates `/mobhat preview <type>`, preview tab completion, preview help entries, and preview links in `/mobhat list`; grant it only to staff or testers who should inspect mob safety details. Fresh defaults allow head-position rabbit, armadillo, frog, turtle, bat, fox and cat. Existing custom allowlists are preserved, so the new types must be added deliberately to both the global and head-position lists. Wearing and removing mobs are separate through `onembcmi.mobhat.wear` and `onembcmi.mobhat.remove`, which default to false, plus exact per-mob nodes such as `onembcmi.mobhat.mob.rabbit`, `onembcmi.mobhat.mob.armadillo`, `onembcmi.mobhat.mob.frog`, `onembcmi.mobhat.mob.turtle`, `onembcmi.mobhat.mob.bat`, `onembcmi.mobhat.mob.fox` and `onembcmi.mobhat.mob.cat` when per-mob permissions are enabled. A Ghost shop cosmetic purchase persists `use`, `wear`, `remove` and only the selected type node to the authoritative server UUID; it does not grant every mob. `onembcmi.mobhat.target`, `onembcmi.mobhat.position`, and `onembcmi.mobhat.alias.hatmob` also default to false for explicit rollout control.

Forage grants `onembcmi.forage.use`, `onembcmi.forage.shop`, `onembcmi.forage.stats`, and `onembcmi.forage.camp` to players by default. These allow the public hub/guidance, personal progress, explicit camp registration and owned workstation access; they do not bypass world, ownership, Initial Camp, Local Introduction, item, payment, or transaction checks. Camp activities must be opened by sneak-right-clicking the player's own composter, even when a command is used nearby. Starter-tool shopping is available before the Local Introduction; global benefits require its completion and a valid Initial Camp. Camps are deliberately registered to the owner's server UUID, never claimed by first use. Admin permissions default false, including for operators: `onembcmi.forage.give` permits tool creation, `.inspect` permits profile and item diagnostics, `.reload` permits config/data reloads, and `.debug` permits diagnostic pages (all suffixes use the `onembcmi.forage` prefix). `onembcmi.forage.admin` includes those child nodes and the staff/testing controls for XP, points, levels, cap reset, older-tool approval, balance/config checks, exports, camp inspection/release, and recovery acknowledgement. Grant it only to staff operating those controls. The separate `onembcmi.forage.camps.regions` permission allows protected-camp whitelist management and defaults to false even for operators; it is deliberately not inherited from `onembcmi.forage.admin`. Grant it explicitly to designated region-protection staff. It does not grant WorldGuard/WorldEdit commands or bypass region membership and Forage camp ownership. Read-only checks and exports remain available while gameplay is disabled. Tool integrity guards remain active during dormancy. Arbitrary quest reward commands are blocked until an audited delivery adapter can verify their outcome; an allowlisted prefix or accepted dispatch is insufficient. See the [Forage player guide](plugins/forage-camps.md) for the player flow. Private operational evidence is kept in the source repository.

AutoSell grants `onembcmi.autosell.use`, `onembcmi.autosell.toggle`, and `onembcmi.autosell.preview` to players by default so `/autosell` can open the opt-in GUI, turn the feature on/off, change category/filter/world/trigger preferences, preview normal-inventory items before selling, use the quest hub for repeatable daily, weekly, and monthly AutoSell quests and claimable rewards, view the `/autosell milestones` tree for one-time lifetime and bulk-batch goals, and open `/autosell caps` to spend broker points on permanent daily cap unlocks. Background selling requires both `onembcmi.autosell.use` and `onembcmi.autosell.toggle`; both are checked when a batch is scheduled and again before inventory mutation. Removing either permission turns an enabled profile off and saves that state, so restoring access requires a fresh player opt-in. AutoSell only sells selected pure vanilla items from inventory storage slots and never scans hotbar, offhand, armor, open containers, custom items, storage containers, or hard-blacklisted materials by default. Milestone rewards are config-driven and claimed once per player; quest rewards are period-based, reset by daily, weekly, or monthly quest period, and can either pay automatically or wait for manual claiming depending on config. Both reward systems may only run configured direct-console commands whose prefixes are allowlisted. Admin permissions default to false. Grant `onembcmi.autosell.reload` for config/data/worth reloads, `onembcmi.autosell.debug` for held-item eligibility diagnostics, `onembcmi.autosell.warnings` for suspicious volume review, and `onembcmi.autosell.export` for Markdown reports. `onembcmi.autosell.admin` includes those children plus blacklist, category move, inspect, readiness check, compact economy report, chunk heatmap review, passive tuning observation/report commands, scheduled Happy Hour status, and AutoSell boost start/stop commands. Cap permissions are separate: `onembcmi.autosell.cap.20000`, `.100000`, `.250000`, `.500000`, and `.unlimited` increase the daily AutoSell money cap. Purchased cap unlocks are stored in AutoSell player data and can exceed the player's current group cap unless a permission grants more. Operator status alone does not receive admin or cap permissions from plugin.yml defaults.

Upgrade is locked by default. Grant `onembcmi.upgrade.notify` to admins who should see join-time upgrade suggestions, `onembcmi.upgrade.gui` to admins who should open the pending review queue GUI, `onembcmi.upgrade.inspect` to admins who may review player eligibility, `onembcmi.upgrade.simulate` to admins who may use read-only group path and rankup simulation tools, and `onembcmi.upgrade.apply` only to admins trusted to run LuckPerms group changes. `onembcmi.upgrade.admin` includes all Upgrade permissions, but operator status alone does not receive it from plugin.yml defaults. Direct console can run the non-GUI management commands. Upgrade re-checks LuckPerms state before applying and preserves non-managed side groups such as donor, tester, developer, streamer, or notable parents.

SchedulerCheck is direct-console only and explicitly rejects RCON and in-game command senders. All declared permissions default to false for metadata/debug consistency. Direct server console can run the owner commands and see the complete help list. `onembcmi.schedulercheck.check`, `explain`, `export`, and `list` are read/report actions. `onembcmi.schedulercheck.set` can line-edit one CMI scheduler entry's `Enabled: true|false`, `onembcmi.schedulercheck.fix` can dry-run and apply validated scalar scheduler hotfixes, and `onembcmi.schedulercheck.create` can append simple new CMI scheduler entries, so keep the edit/create nodes owner-only even though the runtime command is direct-console only.

[JoinGuard](plugins/joinguard.md#permissions) uses `onembcmi.joinguard.view` for staff access. Grant `.alert`, `.review` and `.clear` separately. Reserve `.admin` for lifecycle, configuration and stopping enforcement. Switching to active mode requires both `.admin` and `.activate`. Linking a reviewed staff suspension requires all four of `.view`, `.review`, `.admin` and `.activate`. Use `.exempt` for accounts excluded from observation.

[CoreProtect investigation review](plugins/coreprotect.md#review-an-alert) uses separate operator-default grants. Give `onembcmi.coreprotect.history` for alert details. Add `onembcmi.coreprotect.cases` for private cases and `onembcmi.coreprotect.review` for editing them. Reserve `onembcmi.coreprotect.audit` for audit searches. Dashboard mining context also needs `onembcmi.staffcenter.view.mining` and the individual tool grants.

StaffCenter's host, dashboard, WarningLens, and Profile retain their existing grants. Give `onembcmi.staffcenter.use` for module status and dashboard entry, and reserve `onembcmi.staffcenter.admin` for host module controls. Routed and legacy WarningLens and Profile commands use their respective module grants. WarningLens reason access requires `onembcmi.warninglens.view.reasons`.

Grant the specific Profile permissions each role needs. Use `onembcmi.profile.client` for inspection, statistics and join log status. Alerts also require `onembcmi.profile.alerts.client`. Profile administrators inherit both grants and control inspection and [join logging](plugins/profile.md#join-history) separately. These grants do not exempt anyone from logging or give direct access to log files. `onembcmi.profile.view.ip` covers stored IP signals and `onembcmi.profile.bans` covers public ban-list review. `onembcmi.profile.admin` includes both of those scopes as well as lookup, export, edit, and reload access.

DropParty grants `onembcmi.dropparty.use`, `onembcmi.dropparty.join`, `onembcmi.dropparty.claim`, and `onembcmi.dropparty.stats` to players by default, but the feature itself installs dormant with `enabled: false`. These nodes open the schedule GUI, permit active-arena travel and moving collection, deliver stored vault items outside the event world, and expose personal/top statistics once staff activate the feature. All `onembcmi.dropparty.admin*` nodes default false, including the `menu`, `edit`, `start`, `geyser`, `loot`, `mini`, `recovery`, `reload`, and `debug` children. The parent grants all children. Recovery permission is especially sensitive: staff must inspect an unresolved claim before choosing `refund` for a delivery that never happened or `finalize` for one that did. Operator status alone does not grant DropParty administration.

Appreciation installs dormant with `enabled: false`, and its entry gate `onembcmi.appreciation.use` also defaults false for an opt-in staff, tester, or patron rollout. Only online players with that node, or the Appreciation admin parent, appear as new recipients. Both participants are rechecked before escrow funding. The supporting `onembcmi.appreciation.gift.xp`, `onembcmi.appreciation.gift.money`, `onembcmi.appreciation.gift.item`, `onembcmi.appreciation.anonymous`, `onembcmi.appreciation.claim`, and `onembcmi.appreciation.stats` nodes default true; none bypasses the entry gate for a new send. Claim remains independent so already-funded gifts stay claimable after a rollout permission is removed. All `onembcmi.appreciation.admin*` nodes default false. The parent includes `menu`, `inspect`, `recovery`, `quota`, `points`, `gifts`, `audit`, `reload`, and `debug`. `onembcmi.appreciation.admin.audit` exposes receipt-only anti-farming indicators for manual staff review; it stores no IP data and does not punish automatically. Recovery is especially sensitive: staff must inspect the receipt and independently verify the external XP, Vault, or inventory boundary before using a confirmed retry, rollback, refund, expiry-finalize, or delivery-finalize action. Operator status alone does not grant Appreciation administration.

[Documentation index](README.md)

## BentoBox

GameTypes keeps its `onembcmi.gametypes.*` grants. The same menu permission applies to `/gametype`, `/1mbbento menu`, and configured island menu shortcuts. The `onembcmi.bentobox.*` grants cover the optional island modules and their administration.

## Next-step guidance

`onembcmi.global.next` defaults to true and permits the global `/next` hub. Each suggestion requires its feature’s normal `.use` permission and active state. Per-feature next commands use that feature’s access independently of the global permission.

Shared focus controls and bars also use `onembcmi.global.next`, together with the selected feature's active state and normal `.use` permission. No new focus permission is introduced. See [One pinned focus goal](focus-goals.md).

First-success checklists use `onembcmi.global.next` plus the participating feature's normal use permission. Optional invitations additionally respect `onembcmi.global.guidance` and the shared hint preferences. Existing destination permissions are rechecked; no new first-step permission grants sales, purchases, rewards or task completion. See [First-success checklists](first-success-checklists.md).

Progression previews reuse existing access: `/votetokens path [chat]` requires `onembcmi.votetokens.use` and `onembcmi.votetokens.progress`; `/journeymap path [chat]` requires `onembcmi.journeymap.use`. JourneyMap hides badge/reward navigation without the corresponding `milestones`/`rewards` permission and rechecks access at click time. Previews grant no trade or claim permission.

KitStreaks guidance reuses `onembcmi.kitstreaks.use`; calendar and reward controls retain their existing permissions. Kit navigation also checks CMI kit-command and per-kit access. Optional reminders require shared guidance access and follow its preferences. No new permission node is introduced.

Automatic focused welcomes require `onembcmi.global.next` and `onembcmi.global.guidance`, plus the selected feature's current access. `/next welcome` uses next-step access; `/guidance welcomes on|off` uses guidance access and changes only the player's own preference. No welcome permission grants gameplay actions. See [Focused welcome](focused-welcome.md).

Collect community guidance reuses `onembcmi.collect.use` and `onembcmi.collect.stats`. The accepted-items action additionally requires `onembcmi.collect.submit` and a valid submission world/week. Shared next/focus and optional welcomes retain their global checks. No new permission grants contributions or rewards. See [Community contribution](community-contribution.md).

## Fireworks

`onembcmi.fireworks.admin` defaults to false, including for operators, and gates the complete command root. It grants child nodes `gui`, `edit`, `give`, `inspect`, `toggle`, `preview`, `stop`, `reload`, and `debug`; explicit child denials still apply to active feature actions. Direct console is trusted; players need no permission to place eligible items. See [Fireworks](plugins/fireworks.md).

## Advent

`onembcmi.advent.use` and `onembcmi.advent.claim` default true. `onembcmi.advent.admin` defaults false, including for operators. The feature installs dormant; staff enable it deliberately. `calendar.yml` has a separate `season.live` gate for real progress and payouts. All date previews require admin permission and never deliver rewards.

## Boosters administration

`onembcmi.boosters.admin` (default op) or legacy `onemb.boosters.admin` grants the `/rate admin mcmmo` GUI, presets, skill selection, scheduling, queue editing, cancellation and stopping. Permissions are checked again at action and durable confirmation time. The ordinary `onembcmi.boosters.use` permission grants no booster mutation. Population automation is separately disabled by default in config. See [Boosters](plugins/boosters.md).
