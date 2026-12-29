import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORY_DEFINITIONS, assertPathRelativeToDocs, loadAdditionalEntries, loadRegistry } from './docs-lib.mjs';
import { additionalPlayerCommands, commandPurposes, reviewedExamples } from './player-commands.mjs';
import { relatedGuides, tasks } from '../src/lib/guide-topics.mjs';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const cmiProjectRoot = path.join(repoRoot, 'project-docs', 'cmi-api');
const docsRoot = path.join(cmiProjectRoot, 'docs');
const contentRoot = path.join(repoRoot, 'src', 'content', 'docs');
const pluginGuideRoot = path.join(contentRoot, 'player-guides', 'plugins');
const pluginReadme = path.join(docsRoot, 'plugins', 'README.md');
const publicRepoBlob = 'https://github.com/mrfdev/1MB-Plugins-Docs/blob/main';
const publicRepoTree = 'https://github.com/mrfdev/1MB-Plugins-Docs/tree/main';

const PLAYER_GUIDE_OVERRIDES = {
  '1mb-cmiapi-lib': {
    intro: 'The 1MB Library Core provides shared commands, translations, menus and guidance for the feature plugins.',
  },
  discordchat: {
    intro: 'Linked players can earn DiscordChat EXP by taking part in conversations in the server chat channel.',
  },
  chestfinder: {
    fullSourceGuide: true,
    includeInCommandIndex: false,
    commands: [],
    description: 'Search your own privately locked containers where Chest Finder is enabled.',
    summary: 'Optional search for items in your own locked storage, where enabled.',
  },
  coreprotect: {
    fullSourceGuide: true,
    includeInCommandIndex: false,
    description: 'Review ore history and mining reports with the tools available to authorized staff.',
    summary: 'Mining history and ore reports for authorized staff.',
  },
  joinguard: {
    fullSourceGuide: true,
    includeInCommandIndex: false,
    description: 'How authorized staff can review a JoinGuard alert in context.',
    summary: 'Staff review of unusual activity after a player joins.',
  },
  nosplitlines: {
    fullSourceGuide: true,
    includeInCommandIndex: false,
    description: 'How item names and descriptions appear in supported inventory menus.',
    summary: 'Keeps tooltip text together on supported menu buttons.',
  },
  cmiprobe: {
    includeInCommandIndex: false,
  },
  wiki: {
    features: [
      'Ask Minecraft questions and get reviewed answers or links to the Minecraft Wiki.',
      'Choose a result when more than one topic matches.',
    ],
    quickStart: [
      'Type `/wiki` to see help and examples.',
      'Try `/wiki how do I breed frogs` to ask a question.',
      'If several results are shown, choose one with `/wiki choose 1` or the matching number.',
    ],
    examples: ['/wiki how do I breed frogs', '/wiki recent'],
    notes: [
      'Wait for the in-game cooldown before asking another question.',
      'Your recent questions are only kept for the current session.',
    ],
    commands: ['/wiki', '/wiki help', '/wiki <question or topic>', '/wiki choose <number>', '/wiki recent'],
    commandDescriptions: {
      '/wiki': 'Opens Wiki Assistant with examples.',
      '/wiki help': 'Shows how to ask questions and use choices.',
      '/wiki <question or topic>': 'Looks up a Minecraft topic or question.',
      '/wiki choose <number>': 'Selects a numbered result from the choices shown.',
      '/wiki recent': 'Shows your recent questions for this session.',
    },
    commandTableExamples: {
      '/wiki <question or topic>': '/wiki how do I breed frogs',
      '/wiki choose <number>': '/wiki choose 1',
    },
  },
  hideandsheep: {
    fullSourceGuide: true,
    playerDocument: 'hideandsheep-player-guide.md',
    staffDocument: 'hideandsheep.md',
    summary: 'Join a round, find the different-sized Woolbur among decoys, and spend Sheep points on rewards.',
    description: 'Learn how to join Hide and Sheep, recognize Woolbur, follow fair-play rules and collect rewards.',
    commands: ['/sheep', '/sheep join', '/sheep leave', '/sheep stats', '/sheep book', '/sheep rewards', '/sheep info', '/sheep help'],
    commandDescriptions: {
      '/sheep': 'Opens the event menu with round status, joining and your points.',
      '/sheep join': 'Joins the current gathering or search; each round requires a new entry.',
      '/sheep leave': 'Leaves this round and restores access to ordinary travel and perks.',
      '/sheep stats': 'Shows participation, finds, lifetime points and spendable points.',
      '/sheep book': 'Opens Woolbur’s story and the rules.',
      '/sheep rewards': 'Opens the reward shop and its claim-world requirements.',
      '/sheep info': 'Introduces the feature and current availability.',
      '/sheep help': 'Shows the commands available to you.',
    },
  },
  advent: {
    summary: 'Find the daily elf, return to Santa, and unlock Christmas presents during the December season.',
    intro: 'When staff open Advent, visit Santa during December 1–24, find the current elf and return to unlock that day’s present. Earned rewards can be collected later before the season closes.',
    guide: 'Open `/advent` to browse the calendar and activities. Use `/advent elf` for the daily landmark clue, then interact with Santa after finding that day’s elf. The command menu is for browsing and cannot unlock a present on its own.',
    features: [
      'One exact-date elf discovery and Santa present unlock for each of December’s first 24 days.',
      'Separate earned-reward claims, with a preview and confirmation for any choice.',
      'Stories and a personal Christmas passport with cumulative stamps.',
      'Approved Kindness postcards, community progress and an optional Missing Mitten quest.',
      'Clear available, unlocked, missed and delivered states in the calendar and reward menus.',
    ],
    quickStart: [
      'Use `/advent` to check the season, today’s progress and available activities.',
      'During an open December 1–24 day, use `/advent elf`, find its elf and return to Santa.',
      'Unlock that same day’s present through Santa, then use `/advent claim` for earned rewards.',
      'Collect everything before January 1, 2027 at 00:00 Europe/Amsterdam.',
    ],
    commands: [
      '/advent', '/advent tree', '/advent elf', '/advent claim', '/advent rewards',
      '/advent stories', '/advent stats', '/advent milestones', '/advent extras',
      '/advent passport', '/advent passport download', '/advent kindness', '/advent postcard',
      '/advent mitten', '/advent community', '/advent info', '/advent help',
    ],
    commandDescriptions: {
      '/advent': 'Opens the Christmas workshop index.',
      '/advent tree': 'Shows all 24 presents and their unlock states.',
      '/advent elf': 'Shows the current elf’s landmark clue and next step.',
      '/advent claim': 'Opens earned rewards for selection and confirmed collection.',
      '/advent rewards': 'Opens the same earned-rewards menu.',
      '/advent stories': 'Opens stories earned through unlocked days.',
      '/advent stats': 'Shows personal progress, counters and milestones.',
      '/advent milestones': 'Shows personal milestones and community progress.',
      '/advent extras': 'Shows independent bonus-day and enabled quest rewards.',
      '/advent passport': 'Shows your seasonal stamps and optional quest badge.',
      '/advent passport download': 'Creates a signed souvenir of your current passport.',
      '/advent kindness': 'Opens the approved Kindness book and postcard controls.',
      '/advent postcard': 'Opens the same Kindness menu.',
      '/advent mitten': 'Shows the optional quest’s current stage and landmark clue.',
      '/advent community': 'Shows community milestones and photo-spot guidance.',
      '/advent info': 'Introduces Advent and its current availability.',
      '/advent help': 'Opens the player guide book.',
    },
    notes: [
      'Dates use Europe/Amsterdam. Find the elf and unlock the present on the same day; missed days cannot be caught up later.',
      'Earned claims remain available from any world to living Survival players until the exclusive January 1 cutoff.',
      'Public progression and optional activities depend on staff activation and the server’s finalized reward setup.',
    ],
  },
  scheduledtips: {
    summary: 'Receive useful tips for your world, permissions and playtime, with menus to review topics and quiet controls.',
    intro: 'ScheduledTips chooses useful topics separately for each player. Your world, available permissions and recorded playtime shape the mix, while shared guidance settings control how optional hints reach you.',
    quickStart: [
      'Open `/tips` to review delivery status, the tip catalogue and optional purchased skips.',
      'Open `/guidance` for free frequency, pause and display controls.',
      'After enough normal chat views, hide a repeated topic in the catalogue or with `/tips dismiss <tip-id>`.',
    ],
    commandDescriptions: {
      '/tips': 'Opens your tips menu, catalogue and optional skip purchase.',
      '/tips gui': 'Opens the same tips menu.',
      '/tips settings': 'Opens the tips home page and shared-settings links.',
      '/tips on': 'Resumes an old saved off preference, still respecting shared guidance settings.',
      '/tips off': 'Opens the paid-skip review menu without charging or setting permanent quiet mode.',
      '/tips toggle': 'Resumes an old off preference or opens the skip review.',
      '/tips suppress': 'Opens the optional skip purchase for review and confirmation.',
      '/tips dismiss <tip-id>': 'Hides a topic after its qualifying-chat-view threshold is met.',
      '/tips reset': 'Resets local tip counts and preferences; keeps purchased skips and shared guidance choices.',
      '/tips retry': 'Retries safe preference and allowance recovery without repeating an uncertain payment.',
    },
    notes: [
      'The default optional purchase skips 250 eligible scheduled tips for $2,500; review the in-game quote before confirming.',
      'Free /guidance quiet controls, RecordingMode pauses and saved hidden choices remain respected.',
      'Playtime weighting changes the mix of topics, not the scheduled message frequency.',
    ],
  },
  fireworks: {
    fullSourceGuide: true,
    playerDocument: 'fireworks-player-guide.md',
    staffDocument: 'fireworks.md',
    summary: 'Use special celebration items to launch short cosmetic fireworks without commands.',
    description: 'Activate special fireworks and fountains, understand cooldowns, and keep older event items safe.',
    commands: [],
    includeInCommandIndex: false,
  },
  forage: {
    fullSourceGuide: true,
    playerDocument: 'forage-camps.md',
    summary: 'Gather with curated tools, maintain your camps, and earn shared progression and rewards.',
    intro: 'Gather with curated tools, maintain one Initial Camp and two optional Secondary Camps, and share progression across approved worlds.',
    description: 'Learn Forage camps, tools, exact sources, repairs, quests, Herbarium collections and seasonal rewards.',
    commandTableExamples: {
      '/forage sources family <id> [page]': '/forage sources family flora',
      '/forage source <name>': '/forage source seagrass',
      '/forage source block <name>': '/forage source block seagrass',
      '/forage source creature <name>': '/forage source creature cow',
      '/forage source search <name>': '/forage source search stone',
    },
    features: [
      'One Dappled Forest Initial Camp and two optional Secondary Camps, each with a Local Introduction.',
      'Eight curated gathering tools with separate player and tool progression.',
      'Global XP, points, skill branches, daily limits and daily, weekly and monthly quests.',
      'Owned workstation purchases, reward claims, upgrades, Repair & Merge, turn-ins and dust crafting.',
      'A permanent Herbarium, quarterly Community Efforts and a one-time participation map-art reward.',
      'Exact source lookup, quest/tool links, modern plant routes and five Brush activities.',
    ],
  },
  staffcenter: {
    staffDocument: 'staffcenter.md',
    intro: 'Review CMI player context, moderation events, and identity profiles with authorized staff permissions.',
    guide: 'StaffCenter brings the player dashboard, WarningLens, and Profile together. Each tool has its own grants and runtime settings.',
    quickStart: [
      'Use `/staffcenter modules` to check the dashboard, WarningLens, and Profile states.',
      'Open the [StaffCenter staff reference](/staff-reference/plugins/staffcenter/) for module commands, permissions, and upgrade steps.',
    ],
    commands: ['/staffcenter modules'],
    commandDescriptions: {
      '/staffcenter modules': 'Shows configured and runtime states for the staff modules. Staff permissions required.',
    },
    includeInCommandIndex: false,
  },
  servercheck: {
    staffDocument: 'servercheck.md',
    intro: 'Review server readiness, inspect plugin dependencies, investigate performance, and compare world settings.',
    guide: 'ServerCheck brings plugin inventory, startup diagnostics, post-update smoke checks, hopper triage, Spark performance reviews, and WorldSnapshot baselines into one staff tool.',
    quickStart: [
      'Use `/servercheck status` to see the runtime and module states.',
      'Use `/servercheck worlds status` to review the current world baseline when WorldSnapshot is active.',
      'Follow the [ServerCheck staff reference](/staff-reference/plugins/servercheck/) for permissions, command examples, and upgrade steps.',
    ],
    commands: ['/servercheck status', '/servercheck worlds status'],
    commandDescriptions: {
      '/servercheck status': 'Shows the runtime, module states, and latest smoke result. Staff permissions required.',
      '/servercheck worlds status': 'Shows the WorldSnapshot baseline and latest comparison summary. Staff permissions required.',
    },
    includeInCommandIndex: false,
  },
  worthaudit: {
    staffDocument: 'worthaudit.md',
    intro: 'Compare CMI worth with recipes, villager trades, observed sales, and ShopGUI+ prices.',
    guide: 'WorthAudit helps economy reviewers compare CMI worth values with recipes, villager trades, observed sales, and ShopGUI+ prices.',
    quickStart: [
      'Use `/worthaudit status` to see which audit modules are available.',
      'Follow the [WorthAudit staff reference](/staff-reference/plugins/worthaudit/) for permissions, saved reports, and upgrade steps.',
    ],
    commands: ['/worthaudit status'],
    commandDescriptions: {
      '/worthaudit status': 'Shows the audit modules and their status. Staff permissions required.',
    },
    includeInCommandIndex: false,
  },
  halloweenvirus: {
    fullSourceGuide: true,
    staffDocument: 'halloweenvirus-administration.md',
  },
  autosell: {
    summary: 'Choose which ordinary inventory items to sell, preview the result, and follow quests and milestones.',
    intro: 'AutoSell sells selected ordinary inventory items when you opt in. Choose categories or individual materials, check your filters and daily allowance, then preview what would be sold before enabling it.',
    guide: 'Use /autosell onlysell cobblestone to turn selling on for just cobblestone, or use the menu for a broader selection. This shortcut replaces your item selection while keeping value filters and item protections. Quest and milestone cards explain what remains, what you earn and where to claim. Shared /guidance controls let you reduce or hide optional reward reminders.',
    quickStart: [
      'Open `/autosell` and review which items and categories are selected.',
      'Use `/autosell preview` to check eligible items and any reason selling is paused.',
      'Turn selling on in the menu, or use `/autosell onlysell cobblestone` for a single material.',
      'Use `/autosell next` for a useful next step, or `/next guide autosell` for the first-sale checklist.',
    ],
    commandDescriptions: {
      '/autosell onlysell <material>': 'Enables AutoSell for this material and replaces the previous item selection.',
      '/autosell review [reference]': 'Shows your own held request, its current status and a report you can send to staff.',
    },
    commandTableExamples: {
      '/autosell reminders <hide|show>': '/autosell reminders hide',
      '/autosell onlysell <material>': '/autosell onlysell cobblestone',
      '/autosell trigger <always|full>': '/autosell trigger full',
      '/autosell items <category>': '/autosell items mining',
      '/autosell category <id> on|off': '/autosell category mining on',
      '/autosell item <material> on|off': '/autosell item cobblestone on',
    },
  },
  afkshrine: {
    summary: 'Turn AFK time into shrine visuals, return postcards, tokens, milestones, quests, presets, and community progress.',
    intro: 'AFKShrine turns server AFK time into a small personal shrine experience. When you become AFK, the feature can show soft particles, a private bossbar, and progress views. When you return, AFKShrine can show a private postcard summary and let you claim pending tokens, review rewards, check milestones, and personalize your shrine preset.',
    guide: 'AFKShrine is meant to make being away feel clearer and a little more fun, without automatically dumping rewards into your inventory. Your AFK sessions can create pending AFKShrine tokens, milestone progress, quest progress, and collection album entries. You return, review what happened, then claim or trade rewards when you are ready.',
    features: [
      'AFK shrine visuals with soft particles, optional sparkles, and a private bossbar while you are AFK.',
      'Compact private return postcards with Details and eligible Claim controls; /afkshrine postcard opens the latest visit from this login.',
      'Dynamic bossbar views for session time, reward eligibility, pending tokens, daily caps, streaks, seasonal progress, and community progress.',
      'Pending-token claiming and preview-first reward trades, including a confirmed batch of affordable rewards through /afkshrine trade all.',
      'A six-month expiry for unclaimed points, with a visible next deadline; claimed balances do not expire.',
      'Time, biome, safety, risk, adventure, weather, seasonal, dimension, collection, and streak milestones and quests.',
      'Permission-gated particle presets that players can inspect and select.',
      'A collection album and reset summary showing completed, repeatable, refreshed, and still-available goals.',
      'Optional low-reward bed-rest activity with cooldown protection.',
      'Server-wide community milestones with temporary celebration windows.',
      'Optional captured-item tools and upgrades configured by staff.',
    ],
    quickStart: [
      'Start with `/afkshrine menu` or `/afkshrine gui` to open the AFKShrine hub.',
      'After an AFK session, read the AFK postcard summary and use `/afkshrine claim` if you have pending tokens.',
      'Use `/afkshrine rewards` before trading so you can see costs, one-time rewards, repeatable rewards, and what you can afford.',
      'Use `/afkshrine milestones` and `/afkshrine album` when you want to explore longer-term goals.',
    ],
    examples: [
      '/afkshrine menu',
      '/afkshrine claim',
      '/afkshrine rewards',
      '/afkshrine trade',
      '/afkshrine milestones weather',
      '/afkshrine album',
      '/afkshrine resets ready',
      '/afkshrine presets',
      '/afkshrine preset mint',
    ],
    commandDescriptions: {
      '/afkshrine': 'Start here to check what you earned while away and explore shrine rewards.',
      '/afkshrine toggle': 'Turns your personal AFKShrine participation on or off when the feature allows it.',
      '/afkshrine status': 'Shows your current AFKShrine state and basic settings.',
      '/afkshrine stats [personal|server]': 'Shows personal AFKShrine stats or server-wide AFKShrine stats.',
      '/afkshrine stats 1': 'Shows the personal AFKShrine stats page.',
      '/afkshrine stats 2': 'Shows the global/server AFKShrine stats page.',
      '/afkshrine balance': 'Shows pending tokens, claimed spendable tokens, streaks, and related progress.',
      '/afkshrine claim': 'Moves pending AFKShrine tokens into your claimed spendable balance.',
      '/afkshrine rewards [page]': 'Lists configured reward trades, costs, availability, one-time state, and whether you can afford them.',
      '/afkshrine trade': 'Opens the reward overview so you can choose a trade instead of guessing an id.',
      '/afkshrine trade all': 'Previews one affordable copy of each selected eligible reward before confirmation.',
      '/afkshrine postcard': 'Opens the latest return postcard from your current login.',
      '/afkshrine trade <reward> [confirm]': 'Previews a reward trade, or confirms it when you include confirm.',
      '/afkshrine gui': 'Opens the AFKShrine GUI hub.',
      '/afkshrine menu': 'Opens the AFKShrine GUI hub.',
      '/afkshrine tools': 'Preview the next upgrade for a shrine spear or shield.',
      '/afkshrine upgrades': 'Upgrade a shrine spear or shield with physical AFKShrine Tokens.',
      '/afkshrine exchanges': 'Trade eight AFKShrine Notes for four DiscordChat points or one physical token.',
      '/afkshrine notes': 'Open the same Note exchange as /afkshrine exchanges.',
      '/afkshrine books': 'Browse lore books available through shrine exchanges.',
      '/afkshrine books list': 'List the lore book exchanges in chat.',
      '/afkshrine books claim <action> [confirm]': 'Preview a lore book exchange or confirm the selected trade.',
      '/afkshrine tools list': 'Lists available AFKShrine tool actions in chat.',
      '/afkshrine tools claim <action> [confirm]': 'Previews or confirms a tool action that spends captured AFKShrine special items.',
      '/afkshrine milestones [all|time|biomes|safety|risk|quests|weather|seasonal|dimensions|collections|streaks|claim-streak] [page]': 'Explains AFKShrine milestone families and how they repeat or unlock.',
      '/afkshrine quests': 'Shows AFKShrine quest progress such as weather, seasonal, adventure, and dimension goals.',
      '/afkshrine resets [category|daily|weekly|monthly|ready|used|complete|inactive] [page]': 'Shows which repeatable milestones refreshed, are ready, were used, or are complete.',
      '/afkshrine album [all|time|biomes|safety|risk|events|quests|weather|seasonal|streaks|collections] [page]': 'Shows your AFKShrine collection album and completion counts.',
      '/afkshrine community': 'Shows server-wide AFKShrine community milestone progress.',
      '/afkshrine top [daily|weekly|monthly|lifetime]': 'Shows AFKShrine leaderboards.',
      '/afkshrine styles': 'Older alias for listing shrine styles.',
      '/afkshrine style [style]': 'Older alias for showing or setting your shrine preset.',
      '/afkshrine presets': 'Lists shrine particle presets with availability and hover details.',
      '/afkshrine preset [preset]': 'Shows your current preset, lists presets, or sets your chosen preset.',
      '/afkshrine preview [style] [seconds]': 'Previews a shrine preset when preview access is enabled.',
      '/afkshrine preview stop': 'Stops your active shrine preset preview.',
    },
    notes: [
      'AFK postcards are private welcome-back summaries, not public broadcasts.',
      'Details opens a postcard menu; Claim appears only when you have pending tokens and permission to claim them.',
      'Existing pending balances receive a six-month grace period from the feature rollout. New earnings do not extend older deadlines.',
      'Pending tokens are not spendable until you claim them with /afkshrine claim.',
      'Reward trades preview first; commands that spend tokens or items require confirmation.',
      'Some presets, tools, upgrades, and previews may be locked by rank, event progress, beta access, or server configuration.',
      'Bed rest and same-location checks are intentionally conservative so AFKShrine stays a fun passive feature instead of a farm.',
    ],
  },
  potions: {
    includeInCommandIndex: true,
    commands: ['/potions', '/potions inspect', '/potions info', '/potions help'],
    commandDescriptions: {
      '/potions': 'Inspect a custom event potion held in either hand.',
      '/potions inspect': 'Check the effects, duration and cost of your event potion before drinking it.',
    },
  },
  antifire: {
    includeInCommandIndex: true,
    summary: 'Protect builds from unwanted fire spread and block burning while preserving configured permanent fireplaces.',
    description: 'Learn how AntiFire protects builds in the background and how players can view its public protection status.',
    intro: 'AntiFire is the server fire-protection layer. It starts early, blocks unwanted fire spread and block burning, removes temporary fire after a delay, and preserves configured permanent fireplaces.',
    guide: 'AntiFire works passively, so players do not need to enable it or manage settings. Use the public info command when you want to confirm which protections are active. Trusted staff have separate permission-gated controls in the full technical reference.',
    pageIntro: 'This page explains the AntiFire protection players benefit from automatically and the safe public commands anyone can use to inspect it.',
    audienceHeading: 'How Players Use It',
    features: [
      'Automatic protection against natural fire spread when the server setting is enabled.',
      'Block-burn prevention so protected builds are not consumed by nearby fire.',
      'Delayed cleanup for tracked temporary fire caused by players, lightning, lava, and other configured ignition sources.',
      'Permanent fire on netherrack so intentional fireplaces can keep burning.',
      'Optional permanent soul fire on soul sand and soul soil when staff enable it.',
      'A public protection summary showing the active fire-spread, block-burn, cleanup, and permanent-soul-fire states.',
      'Early independent startup so fire protection does not wait for CMI or the shared 1MB library.',
    ],
    quickStart: [
      'You do not need to enable AntiFire; its protection runs automatically.',
      'Run `/_antifire info` to view the public plugin, build-target, and protection summary.',
      'Run `/_antifire` for the same public summary when you do not have trusted management access.',
    ],
    commands: [
      '/_antifire',
      '/_antifire info',
    ],
    examples: [
      '/_antifire info',
      '/_antifire',
    ],
    commandDescriptions: {
      '/_antifire': 'Shows the public AntiFire information page for regular players.',
      '/_antifire info': 'Shows the public plugin, build-target, and active protection summary.',
    },
    notes: [
      'AntiFire is passive protection, not a gameplay progression system.',
      'It prevents fire spread and block burning; it does not currently prevent fire damage to players or mobs.',
      'Reload, toggle, and debug controls are restricted to explicitly trusted staff and are documented in the full reference.',
      'The maintained artifact is 1MB-Lib-AntiFire; the old standalone jar must not run beside it.',
    ],
  },
  bedrockchatbridge: {
    summary: 'Verify the temporary fail-closed Bedrock chat compatibility bridge on authorized test servers.',
    description: 'Learn how authorized testers inspect the temporary Bedrock chat compatibility bridge.',
    intro: 'BedrockChatBridge is a temporary compatibility feature for servers using CMI Paper chat and Floodgate. It reroutes only eligible Floodgate senders after CMI formatting, leaves Java chat untouched, and stops rerouting if its dependency or listener-order checks fail.',
    guide: 'Authorized testers use the read-only status and information commands to confirm whether the bridge is active and why. Lifecycle changes and deeper diagnostics are permission-gated and remain in the full technical reference.',
    pageIntro: 'This page explains the safe, read-only BedrockChatBridge checks available to authorized testers. It is not a normal player feature.',
    audienceHeading: 'How Testers Use It',
    features: [
      'Floodgate-only chat rerouting after CMI has produced the viewer-specific message.',
      'Java-player chat remains on its normal delivery path.',
      'Fail-closed dependency, formatter, and listener-order checks before activation.',
      'Read-only status and information commands for authorized verification.',
    ],
    quickStart: [
      'Run `/bedrockchatbridge status` on an authorized test server to inspect the current bridge state.',
      'Use `/bedrockchatbridge info` for a short explanation of the compatibility feature.',
      'Open the full reference before running permission-gated lifecycle or hook diagnostics.',
    ],
    commands: [
      '/bedrockchatbridge',
      '/bedrockchatbridge status',
      '/bedrockchatbridge info',
      '/bedrockchatbridge help',
    ],
    examples: [
      '/bedrockchatbridge',
      '/bedrockchatbridge status',
      '/bedrockchatbridge info',
      '/bedrockchatbridge help',
    ],
    commandDescriptions: {
      '/bedrockchatbridge': 'Shows the current bridge state and pending delivery count.',
      '/bedrockchatbridge status': 'Shows whether the bridge is active, dormant, or unavailable.',
      '/bedrockchatbridge info': 'Explains the temporary Floodgate and Paper-chat compatibility role.',
      '/bedrockchatbridge help': 'Shows the BedrockChatBridge command help available to you.',
    },
    notes: [
      'BedrockChatBridge is a temporary compatibility feature and should be removed once the upstream behavior no longer needs it.',
      'The bridge requires Paper chat formatting and Floodgate; it does not reroute Java-player chat.',
      'Configuration edits, lifecycle changes, and hook diagnostics are restricted to authorized staff.',
    ],
    includeInCommandIndex: false,
  },
  boosters: {
    summary: 'Check which server-wide boosters are active for skills, jobs, points, and special events.',
    intro: 'Boosters lets players check the current server booster status from one simple place. Use it when you want to know whether skill, job, points, or event multipliers are active before you start grinding.',
    features: [
      'A single /rate overview for active mcMMO, Jobs, Points, and DiscordChat event multipliers.',
      'Current booster rates, remaining time, and integration state in chat.',
      'Subtle join reminders when a booster is active.',
      'A personal reminder preference that players can turn on or off.',
    ],
  },
  coconut: {
    summary: 'Open the shared Event Hunts index and follow the seven-day Summer Coconut Hunt when its season is active.',
    intro: 'Coconut Hunt is the Summer module in the shared Event Hunts feature. Its preserved 2027 edition uses 70 collectible coconut heads across seven cumulative daily waves, with personal progress, rewards, Coconut Points, community goals, and an event shop.',
    guide: 'Open `/hunt` for the shared seasonal-event index or `/coconut` for the Summer overview. During an active edition, travel to the Summer Beach and right-click an unlocked coconut with your main hand. Each coconut counts once for you and remains available to every other player.',
    features: [
      'A shared `/hunt` index for Coconut, Ghost, and Door Hunt events.',
      'Seven cumulative Coconut waves so late players can catch up on unlocked locations.',
      'Personal collection progress, participation streaks, and immutable edition snapshots.',
      'Collection, streak, community, and perfect-completion rewards with durable delivery states.',
      'Coconut Points, contribution totals, and a confirmation-gated event shop.',
      'Private proximity hints, spotting effects, and discovery celebrations.',
      'Current and historical edition views with guarded reward claims.',
      'A preserved Summer 2027 module that remains dormant until staff deliberately activate it.',
    ],
    quickStart: [
      'Use `/hunt` to see every available Event Hunt, or `/coconut` to open the Summer overview directly.',
      'During an active Summer edition, use the visit action and right-click unlocked coconut heads with your main hand.',
      'Check `/coconut progress`, `/coconut streak`, and `/coconut rewards` as new waves unlock.',
    ],
    commands: [
      '/hunt',
      '/coconut',
      '/coconut info',
      '/coconut progress',
      '/coconut help',
      '/coconut milestones',
      '/coconut streak',
      '/coconut community',
      '/coconut rewards',
      '/coconut points',
      '/coconut shop',
      '/coconut claim <reward-id|all> [event-id]',
      '/coconut history [event-id]',
    ],
    examples: [
      '/hunt',
      '/coconut',
      '/coconut progress',
      '/coconut streak',
      '/coconut community',
      '/coconut rewards',
      '/coconut claim all',
      '/coconut points',
      '/coconut shop',
      '/coconut history summer_2027',
    ],
    commandTableExamples: {
      '/coconut claim <reward-id|all> [event-id]': '/coconut claim all',
      '/coconut history [event-id]': '/coconut history summer_2027',
    },
    commandDescriptions: {
      '/hunt': 'Opens the shared Event Hunts index for Coconut, Ghost, and Door Hunt events.',
      '/coconut': 'Opens the six-row Coconut Hunt overview.',
      '/coconut info': 'Shows the current Summer edition, state, and player documentation.',
      '/coconut progress': 'Shows personal finds and cumulative wave progress.',
      '/coconut help': 'Opens the Coconut Hunt player help page.',
      '/coconut milestones': 'Shows collection milestones and their reward states.',
      '/coconut streak': 'Shows the seven-day participation calendar and streak totals.',
      '/coconut community': 'Shows community goals and your contribution.',
      '/coconut rewards': 'Shows collection, streak, community, and perfect reward states.',
      '/coconut points': 'Shows your Coconut Point balance and earning history.',
      '/coconut shop': 'Opens the confirmation-gated Coconut Points shop.',
      '/coconut claim <reward-id|all> [event-id]': 'Claims one eligible reward or every eligible reward in safe order.',
      '/coconut history [event-id]': 'Shows the current or a retained historical Coconut edition.',
    },
    notes: [
      'The preserved Summer 2027 module is dormant until staff deliberately enable and validate it.',
      'Cumulative waves let you find older unlocked coconuts later, but missed participation dates stay missed.',
      'Undiscovered coordinates are never shown to normal players.',
      'Reward and shop delivery remains limited to configured gameplay worlds.',
    ],
  },
  contentguard: {
    summary: 'Safely test CMI chat-filter rules and control enforcement across player-written text.',
    intro: 'ContentGuard combines the read-only FilterLab simulator with FilterGuard enforcement for signs, books, anvils, item names, entity name tags, and CMI nicknames.',
    guide: 'Authorized staff can inspect the parent lifecycle and both hosted modules with `/contentguard status`. FilterLab and FilterGuard keep their existing commands and configuration, while the parent command lets staff isolate either module without disabling the other one.',
    pageIntro: 'This page explains the permission-gated ContentGuard controls used by authorized staff. It is not a normal player feature.',
    audienceHeading: 'How Staff Use It',
    features: [
      'Read-only FilterLab simulation, rule inspection, counters, and recent test results.',
      'FilterGuard monitoring and configurable enforcement across supported player-written text surfaces.',
      'Independent Lab and Guard lifecycle controls for safe testing or incident isolation.',
      'Compatibility with the existing FilterLab and FilterGuard commands, permissions, placeholders, and configuration.',
    ],
    quickStart: [
      'Run `/contentguard status` to review the parent lifecycle and both module states.',
      'Use `/filterlab test this is a test message` to simulate a chat-filter rule without sending or punishing.',
      'Use `/filterguard test sign example text` to simulate one protected text surface.',
      'Open the full reference before changing module state or reloading either hosted module.',
    ],
    commands: [
      '/contentguard status',
      '/contentguard module <lab|guard> <true|false>',
      '/filterlab',
      '/filterlab test <message>',
      '/filterlab rules [page]',
      '/filterlab recent [page]',
      '/filterguard',
      '/filterguard test <surface> <text>',
      '/filterguard rules [page]',
      '/filterguard recent [page]',
    ],
    aliases: [
      '/chatfilterlab',
      '/cfilterlab',
      '/chatfilterguard',
      '/cfguard',
    ],
    examples: [
      '/contentguard status',
      '/filterlab test this is a test message',
      '/filterlab rules 2',
      '/filterlab recent',
      '/filterguard test sign example text',
      '/filterguard test nickname example-name',
      '/filterguard recent 2',
    ],
    commandTableExamples: {
      '/contentguard module <lab|guard> <true|false>': '/contentguard module lab true',
      '/filterlab test <message>': '/filterlab test this is a test message',
      '/filterlab rules [page]': '/filterlab rules 2',
      '/filterguard test <surface> <text>': '/filterguard test sign example text',
      '/filterguard recent [page]': '/filterguard recent 2',
    },
    commandDescriptions: {
      '/contentguard status': 'Shows the ContentGuard lifecycle and current Lab and Guard module states.',
      '/contentguard module <lab|guard> <true|false>': 'Enables or disables the selected Lab or Guard module.',
      '/filterlab': 'Shows the read-only FilterLab status overview.',
      '/filterlab test <message>': 'Simulates text against loaded CMI chat-filter rules without sending or punishing.',
      '/filterlab rules [page]': 'Lists loaded deny rules and their enabled state.',
      '/filterlab recent [page]': 'Shows recent local FilterLab simulations from this runtime.',
      '/filterguard': 'Shows the current FilterGuard enforcement status.',
      '/filterguard test <surface> <text>': 'Simulates a supported text surface without editing live content.',
      '/filterguard rules [page]': 'Lists the loaded rules used by FilterGuard.',
      '/filterguard recent [page]': 'Shows recent FilterGuard detections from this runtime.',
    },
    notes: [
      'ContentGuard is permission-gated and intended for authorized staff.',
      'ContentGuard starts dormant on a fresh installation until staff deliberately activate it.',
      'Pausing Guard leaves the read-only FilterLab simulator available when Lab remains enabled.',
      'Do not load the former standalone FilterLab or FilterGuard jars beside ContentGuard.',
    ],
    includeInCommandIndex: false,
  },
  doors: {
    summary: 'Join the daily Trick-or-Treat Door Hunt through the shared Event Hunts index when its Halloween season is active.',
    intro: 'Trick-or-Treat Doors turns the 1MoreBlock Halloween world into a daily door hunt. Find marked houses, knock correctly, and discover a family-friendly trick or a treat while building seasonal statistics, quests, milestones, and reward unlocks.',
    guide: 'Open `/hunt` for the shared Event Hunts index or `/doors` for the Halloween Door Hunt overview. During an active season, travel with `/halloween`, find a closed door marked by a golden pressure plate, empty your main hand, and left-click the door three times within five seconds.',
    features: [
      'A shared `/hunt` index for Coconut, Ghost, and Door Hunt events.',
      'Daily marked-door discoveries with weighted trick-or-treat results.',
      'Coordinate-free hints toward an unfinished eligible door.',
      'Personal seasonal totals, treat and trick counts, active days, and streaks.',
      'A discovered-door journal that never reveals unfinished locations.',
      'Quest streams and milestones based on event participation.',
      'A persistent Treat Bag and direct claims for earned milestone prizes.',
      'A confirmed exchange of 256 matching Halloween candy items for one gift per player and season.',
      'Post-event claims and trading through the season deadline while the module remains enabled.',
      'A dormant-by-default module that opens only during authorized event or staff-test windows.',
    ],
    quickStart: [
      'Run `/hunt` to browse all Event Hunts, or `/doors` to open the Door Hunt overview directly.',
      'During an active season, use `/halloween` and find a closed door with a golden pressure plate.',
      'With an empty main hand, left-click the marked door three times within five seconds.',
      'Use `/doors treatbag` for saved treats and `/doors rewards` for the reward hub in an allowed claim world.',
      'Open `/doors trade` to preview the once-per-season gift before spending spare candy.',
    ],
    commands: [
      '/hunt',
      '/doors',
      '/doors info',
      '/doors help',
      '/doors hint',
      '/doors stats [season]',
      '/doors journal [season] [page]',
      '/doors quests [stream] [season]',
      '/doors treatbag [season]',
      '/doors trade',
      '/doors rewards [season]',
    ],
    aliases: [
      '/totdoors',
      '/totdoor',
      '/trickortreatdoors',
    ],
    examples: [
      '/hunt',
      '/doors',
      '/doors info',
      '/doors hint',
      '/doors stats',
      '/doors journal',
      '/doors quests',
      '/doors treatbag',
      '/doors trade',
      '/doors rewards',
    ],
    notes: [
      'Knocking and travel close when the event ends; saved rewards and the candy exchange follow the separate claim deadline.',
      'The 2026 claim and trade period includes November 7, closing November 8 at 00:00 Europe/Amsterdam.',
      'The golden pressure plate marks the front side; the door must still be closed and your main hand must be empty.',
      'Hints use broad distance and direction language and never reveal exact coordinates.',
      'Claim saved treats and milestone prizes through Doors; no separate /kits unlock is required.',
      'Candy trading uses physical candy from your normal inventory or hotbar, with AutoSell off. Keep the ticket reference if a delivery message asks you to contact staff.',
    ],
    excludeCommandsFromIndex: ['/hunt'],
  },
  bentobox: {
    fullSourceGuide: true,
    playerDocument: 'bentobox-player-guide.md',
    staffDocument: 'bentobox.md',
    summary: 'Open island menus for OneBlock, ChunkBlock, SkyBlock, AcidIsland, CaveBlock, and SkyGrid. Trade at spawn where markets are enabled.',
    description: 'Use GameTypes menus, trade at island markets, join events, and expand your island where these activities are enabled.',
    commands: [
      '/gametype', '/gametype menu [type]', '/gametype status', '/gametype info', '/gametype help',
      '/1mbbento menu [type]', '/1mbbento status',
      '/1mbbento balance', '/1mbbento expand', '/1mbbento info', '/1mbbento help',
      '/oneblock menu', '/cave menu', '/acid menu', '/skyblock menu', '/skygrid menu', '/chunkblock menu',
    ],
    commandDescriptions: {
      '/gametype': 'Opens your current island gametype menu or the gametype index.',
      '/gametype menu [type]': 'Opens a selected island gametype menu.',
      '/1mbbento menu [type]': 'Opens the same island menu as /gametype menu.',
      '/1mbbento status': 'Shows the island activities enabled for each gametype and the market currency.',
      '/1mbbento balance': 'Shows your Island Coin balance in an enabled gametype.',
      '/1mbbento expand': 'Opens the protection expansion menu for eligible island owners.',
      '/1mbbento info': 'Introduces the island features and links to the player guide.',
      '/1mbbento help': 'Lists the island commands available to you.',
    },
    commandTableExamples: {
      '/gametype menu [type]': '/gametype menu oneblock',
      '/1mbbento menu [type]': '/1mbbento menu cave',
    },
  },
  ghosthunt: {
    summary: 'Find seasonal Ghosts, collect earned wave rewards, and spend Ghost Points on bundles or one cosmetic unlock.',
    intro: 'Halloween Ghost Hunt is part of Event Hunts. The 2026 hunt runs October 29 through November 1, with four cumulative waves of six Ghosts: 24 in total. Each completed wave earns its own kit, and all 24 unlock the completion bonus.',
    guide: 'Open `/ghosthunt` for progress, earned rewards and the Ghost Points shop, or `/hunt` for all seasonal activities. During hunting dates, right-click an unlocked Ghost head with your main hand. Each Ghost counts once for you and remains available to others.',
    features: [
      'Four six-Ghost waves with catch-up access until hunting ends.',
      'Four independent wave kits and a separate all-24 completion bonus.',
      'Two one-time item bundles at 20 Ghost Points each.',
      'One permanent choice of Bat, Fox or Cat MobHat for 24 points per edition.',
      'A confirmation page showing the current price and actual bundle contents.',
      'Private full, reduced or off effects and coordinate-free hints during the hunt.',
      'Saved progress and reward claims after hunting ends, through the configured deadline.',
    ],
    quickStart: [
      'Open `/ghosthunt` to check your saved progress and the current event phase.',
      'During the hunt, visit Halloween and right-click unlocked Ghosts; use `/ghosthunt hint` if needed.',
      'Use `/ghosthunt rewards` for earned wave kits and the completion bonus.',
      'Use `/ghosthunt shop` to preview bundles or your one MobHat choice before confirming.',
    ],
    commands: [
      '/hunt', '/ghosthunt', '/ghosthunt info', '/ghosthunt help',
      '/ghosthunt progress', '/ghosthunt milestones', '/ghosthunt streak',
      '/ghosthunt community', '/ghosthunt rewards', '/ghosthunt points', '/ghosthunt shop',
      '/ghosthunt claim <reward-id|all> [event-id]', '/ghosthunt history [event-id]',
      '/ghosthunt hint', '/ghosthunt effects <full|reduced|off>',
    ],
    aliases: [],
    examples: [
      '/hunt', '/ghosthunt', '/ghosthunt progress', '/ghosthunt hint',
      '/ghosthunt effects reduced', '/ghosthunt rewards', '/ghosthunt shop', '/ghosthunt claim all',
    ],
    commandTableExamples: {
      '/ghosthunt claim <reward-id|all> [event-id]': '/ghosthunt claim all',
      '/ghosthunt effects <full|reduced|off>': '/ghosthunt effects reduced',
    },
    commandDescriptions: {
      '/hunt': 'Opens the shared Event Hunts index.',
      '/ghosthunt': 'Opens the Halloween Ghost Hunt overview.',
      '/ghosthunt info': 'Shows the current edition, state and documentation.',
      '/ghosthunt help': 'Opens the player help page.',
      '/ghosthunt progress': 'Shows personal finds and four-wave progress.',
      '/ghosthunt milestones': 'Shows collection milestones and their reward states.',
      '/ghosthunt streak': 'Shows participation and streak statistics; streaks do not gate wave kits.',
      '/ghosthunt community': 'Shows community progress and your contribution.',
      '/ghosthunt rewards': 'Shows the four wave kits and all-24 completion reward.',
      '/ghosthunt points': 'Shows your Ghost Point balance and earning history.',
      '/ghosthunt shop': 'Previews bundles and the one-of-three MobHat choice before purchase.',
      '/ghosthunt claim <reward-id|all> [event-id]': 'Claims eligible rewards before their deadline.',
      '/ghosthunt history [event-id]': 'Shows current or retained editions without merging their progress.',
      '/ghosthunt hint': 'Gives broad distance and direction toward an eligible uncaught Ghost.',
      '/ghosthunt effects <full|reduced|off>': 'Changes private effects without changing reward eligibility.',
    },
    notes: [
      'The updated 2026 Ghost reward window includes November 10 and closes November 11 at 00:00 Europe/Amsterdam. Doors and Halloween Virus retain November 7. Check the in-game menu for installed availability.',
      'Hunting and Halloween travel end after November 1; extending rewards does not reopen the hunt.',
      'Completing all six Ghosts in a wave earns its kit even on a later hunt day. Finding all 24 earns all four wave kits and the bonus.',
      'Claim and shop in an allowed reward world with AutoSell off. Kit overflow drops nearby, so collect somewhere suitable.',
      'A delivered or uncertain purchase is not a new purchase opportunity. Follow the recovery message instead of buying again.',
      'Use `/ghosthunt`. The separate CMI `/ghost` emote does not forward plugin commands.',
    ],
    excludeCommandsFromIndex: ['/hunt'],
  },
  kitstreaks: {
    summary: 'Track kit claim streaks, milestone calendars, and reward progress.',
    intro: 'KitStreaks helps players follow kit claim streaks and milestone rewards. It is meant for players who like daily or recurring kit progress and want to see what they have already claimed.',
  },
  journeymap: {
    summary: 'Follow playtime eras, badges, milestones, and long-term journey rewards.',
    intro: 'JourneyMap turns long-term playtime into visible eras, badges, milestones, and rewards. Use it to see where you are in your 1MoreBlock journey and what milestones are still ahead.',
  },
  namemc: {
    summary: 'Like the server on NameMC, verify it in-game, and receive the configured one-time reward.',
    intro: 'NameMC lets players support the server on NameMC and verify that support in-game. Open the NameMC page, click the heart, then return to the server and run the verify command when you are ready.',
    features: [
      'A direct link from /namemc to the 1MoreBlock NameMC page.',
      'In-game verification of a NameMC server like for the matching Minecraft account.',
      'A configured one-time reward after successful verification.',
      'Persistent status showing whether the account has already verified its like.',
    ],
  },
  nick: {
    summary: 'Pick readable nickname colors, gradients, tools, favorites, and unlockable styles from the safe nickname picker.',
    intro: 'Nick is the safer /nick system on 1MoreBlock. It gives players a curated nickname picker with readable colors, gradients, cleanup tools, favorites, history, and unlockable styles without letting raw color codes or unsafe text into chat.',
    guide: '`/nick` opens the nickname menu with a live preview. Depending on your permissions and unlocks, you can browse public colors, gradients, seasonal styles, group styles, economy unlocks, milestone styles, moods, tools, history, favorites, top nicknames, and bio settings.\n\nThe menu also includes Quick Undo, Style Lab, milestone progress, and Nick Museum when enabled. Style Lab lets you nudge a safe color lighter, darker, warmer, cooler, redder, greener, bluer, pastel, softer, bolder, or random without typing raw hex codes. Nick Museum tracks styles you have used as a personal collection, and Museum Top shows the largest collections for fun.',
    features: [
      'Open the nickname picker with /nick.',
      'Check your current nickname, cooldowns, history, legacy entry, and collection with /nick status.',
      'Pick a safe plain nickname with /nick set YourName.',
      'Restore a recent choice with /nick undo or /nick history.',
      'Save long-term favorites with /nick favorite save 1.',
      'Try small color tweaks with /nick lab lighter, /nick lab pastel, or /nick lab random.',
      'Check configured milestone progress with /nick milestones.',
      'View your collected styles with /nick museum or /nick museum top.',
      'View public nickname rankings with /nick top.',
    ],
    quickStart: [
      'Start with `/nick` to open the nickname picker.',
      'Use `/nick status` to check your current nickname, cooldowns, history, and collection.',
      'Pick a style in the menu, or use `/nick set YourName` when you are ready to choose your plain nickname text.',
    ],
    examples: [
      '/nick',
      '/nick set YourName',
      '/nick lab pastel',
      '/nick milestones',
      '/nick favorite save 1',
      '/nick undo',
    ],
    commandDescriptions: {
      '/nick': 'Opens the safe nickname picker.',
      '/nick <name>': 'Sets your plain nickname text when it passes the server rules.',
      '/nick set <name>': 'Sets your plain nickname text when it passes the server rules.',
      '/nick style <style-id>': 'Applies a trusted color, gradient, mood, group, or event style.',
      '/nick clear': 'Turns your current nickname off while keeping your Nick history and favorites.',
      '/nick undo': 'Restores your previous Nick choice during the quick undo window.',
      '/nick status': 'Shows your current nickname, cooldowns, legacy entry, and collection state.',
      '/nick status <player>': 'Shows public nickname status for another player when available.',
      '/nick bio <short bio>': 'Sets your short public nickname bio.',
      '/nick rate <player> <1-5>': "Rates another player's nickname when rating is available.",
      '/nick top': 'Shows the public nickname leaderboard.',
      '/nick top claim': 'Claims a configured monthly top nickname reward when you qualify.',
      '/nick share chat': 'Shares your current public style in chat when sharing is enabled.',
      '/nick share discord': 'Shares your current public style to Discord when sharing is enabled.',
      '/nick copycat <player>': "Copies another player's public style when you can use it too.",
      '/nick favorite save <slot>': 'Saves your current nickname style into a favorite slot.',
      '/nick favorite use <slot>': 'Restores a saved favorite nickname style.',
      '/nick history': 'Shows recent nickname choices you can restore.',
      '/nick legacy status': 'Shows your captured old nickname when one exists.',
      '/nick legacy restore': 'Uses one remaining legacy restore to bring back the old nickname.',
      '/nick tools': 'Opens cleanup and randomizer tools for your nickname.',
      '/nick lab <lighter|darker|warmer|cooler|redder|greener|bluer|pastel|softer|bolder|random>': 'Tweaks your current style with a safe Style Lab action.',
      '/nick milestones': 'Shows configured milestone progress and unlock hints.',
      '/nick museum': 'Opens your collection of Nick styles you have used before.',
      '/nick museum top': 'Shows the largest Nick style collections.',
      '/nick museum <player>': "Shows another player's Nick collection when you have access.",
      '/nick realname <player>': "Shows a player's real Minecraft name when the command is available.",
    },
  },
  placeholders: {
    summary: 'Operate the shared 1MB placeholder provider and its Catalog, Probe, and Health diagnostics.',
    description: 'Learn how authorized staff inspect the consolidated 1MB placeholder provider and diagnostic modules.',
    intro: 'Placeholders combines the production `%onemb_*%` provider with the former Catalog, Probe, and Health tools behind one `/_placeholders` command and independently switchable modules.',
    guide: 'Authorized staff use `/_placeholders status` and `/_placeholders modules` to inspect the parent and hosted modules. Provider data and the established permission, config, and placeholder namespaces remain compatible, while retired diagnostic roots now live under the Catalog, Probe, and Health subcommands.',
    pageIntro: 'This page explains the permission-gated Placeholders controls used by authorized staff and testers. It is not a normal player feature.',
    audienceHeading: 'How Staff Use It',
    features: [
      'The production `%onemb_*%` PlaceholderAPI provider and its established data remain compatible.',
      'Catalog search and concrete placeholder examples under `/_placeholders catalog`.',
      'Bounded ad hoc parsing and expansion diagnostics under `/_placeholders probe`.',
      'Configured operational checks and Markdown reports under `/_placeholders health`.',
      'Independent Provider, Catalog, Probe, and Health lifecycle switches.',
    ],
    quickStart: [
      'Run `/_placeholders status` to inspect the provider and parent lifecycle.',
      'Use `/_placeholders modules` to review all four hosted module states.',
      'Open the full reference before enabling a dormant diagnostic module or editing provider data.',
    ],
    commands: [
      '/_placeholders status',
      '/_placeholders modules',
      '/_placeholders module <provider|catalog|probe|health> <true|false>',
      '/_placeholders list [category] [page]',
      '/_placeholders get <key>',
      '/_placeholders catalog check <keyword> [page]',
      '/_placeholders probe parse <placeholder> [online-player]',
      '/_placeholders health check [player]',
    ],
    examples: [
      '/_placeholders status',
      '/_placeholders modules',
      '/_placeholders module provider true',
      '/_placeholders list',
      '/_placeholders get server_name',
      '/_placeholders catalog check player',
      '/_placeholders probe parse %onemb_server_name%',
      '/_placeholders health check',
    ],
    commandTableExamples: {
      '/_placeholders module <provider|catalog|probe|health> <true|false>': '/_placeholders module provider true',
      '/_placeholders get <key>': '/_placeholders get server_name',
      '/_placeholders catalog check <keyword> [page]': '/_placeholders catalog check player',
      '/_placeholders probe parse <placeholder> [online-player]': '/_placeholders probe parse %onemb_server_name%',
    },
    commandDescriptions: {
      '/_placeholders status': 'Shows the parent lifecycle and production provider state.',
      '/_placeholders modules': 'Lists the Provider, Catalog, Probe, and Health module states.',
      '/_placeholders module <provider|catalog|probe|health> <true|false>': 'Enables or disables one hosted placeholder module.',
      '/_placeholders list [category] [page]': 'Lists configured production placeholder keys.',
      '/_placeholders get <key>': 'Shows one configured production placeholder value.',
      '/_placeholders catalog check <keyword> [page]': 'Searches the known placeholder catalog by keyword.',
      '/_placeholders probe parse <placeholder> [online-player]': 'Safely parses one concrete placeholder for diagnostic review.',
      '/_placeholders health check [player]': 'Runs the configured operational placeholder sample set.',
    },
    notes: [
      'Placeholders is permission-gated and intended for authorized staff or test environments.',
      'The former `/cmiplaceholders`, `/placeholderprobe`, and `/placeholderhealth` roots are retired; use the nested routes shown above.',
      'The former 1MBPlaceholders provider data and `%onemb_*%` expansion remain compatible.',
      'Do not load any of the four former standalone jars beside the consolidated Placeholders jar.',
    ],
    includeInCommandIndex: false,
  },
  pvptoggle: {
    summary: 'Turn your own PvP state on or off and check your current PvP protection state.',
    intro: 'PvPToggle gives players a clear /pvp switch. Use it to see whether PvP is enabled for you and to turn your own PvP state on or off when the server allows it.',
    features: [
      'A personal PvP on/off switch when the current world and server rules allow it.',
      'A clear status view for the current PvP setting and protection state.',
      'Direct /pvp on, /pvp off, and /pvp toggle choices.',
      'Configurable feedback and visual effects when the state changes.',
    ],
  },
  chunks: {
    summary: 'Choose how much nearby chunk data the server sends you, with a small menu and remembered preferences.',
    intro: 'Chunks changes the server-side chunk data sent around your player. Your client video settings still control how far your game renders. This feature never changes simulation distance.',
    pageIntro: '**This changes the server-side chunks sent to your client.** Set your preferred render distance in your Minecraft client too. Bobby or Distant Horizons can still show cached scenery after you lower `/chunks`; this menu does not clear their caches.',
    guide: 'Open /chunks and choose a displayed Less or More option, or Reset to follow the server default for your current world. The default choices are Less 4 and 6, Reset, and More 12 and 16. Wait for confirmation before making another change. The words less and more select preset groups; repeating more does not keep increasing the number.',
    features: [
      'A small menu with a light blue border, your player head at the bottom left, a help book at the bottom center, and a glowing Back to /menu star immediately left of the close barrier at the bottom right.',
      'Two lower-distance choices, Reset, and two higher-distance choices by default.',
      'Familiar /chunks less, /chunks more, and /chunks reset shortcuts.',
      'A remembered personal preference that survives reconnects after confirmation.',
      'A short cooldown while the server saves and confirms your choice.',
      'Status and paginated help explaining your setting and available choices.',
    ],
    afterFeatures: `## Choosing a Distance

Start with **4 or 6** on Bedrock devices, older Java computers, or a limited connection. Builders with a capable computer and a fast connection can try **16** for wide screenshots. Set your client render distance high enough and give terrain time to arrive.

For Java players, we recommend a compatible [Fabric Loader](https://fabricmc.net/use/installer/) and [Bobby](https://modrinth.com/mod/bobby) setup to keep a low server-side distance while seeing previously visited terrain farther away. Try **32 chunks** in your client if your computer handles it comfortably, or choose a lower setting. Check your client version and the mod's dependencies before installing.

[Bobby stores chunks the server has already sent](https://github.com/Johni0702/bobby), so you need to explore before that scenery can be cached. [Distant Horizons can retain distant terrain between sessions](https://modrinth.com/mod/distanthorizons). Neither makes this menu request 32 live chunks. Cached scenery can be old and does not keep distant farms, entities, or redstone active.`,
    quickStart: [
      'Run `/chunks` to see the current choices.',
      'Try Less **4** or **6** for a lighter server-sent view, or More **12** or **16** for a wider view.',
      'Wait for the change to finish, then check your client render-distance setting.',
      'Use `/chunks reset` to follow the server default, or `/chunks status` to review your setting.',
    ],
    commands: [
      '/chunks',
      '/chunks less [preset]',
      '/chunks more [preset]',
      '/chunks reset',
      '/chunks status [page]',
      '/chunks info [page]',
      '/chunks help [page]',
    ],
    examples: ['/chunks', '/chunks less', '/chunks less 6', '/chunks more 16', '/chunks reset', '/chunks status', '/chunks help 1'],
    commandTableExamples: {
      '/chunks less [preset]': '/chunks less 6',
      '/chunks more [preset]': '/chunks more 16',
      '/chunks status [page]': '/chunks status',
      '/chunks info [page]': '/chunks info',
      '/chunks help [page]': '/chunks help 1',
    },
    commandDescriptions: {
      '/chunks': 'Opens the view-distance menu.',
      '/chunks less [preset]': 'Selects an enabled Less preset; defaults to 4 when omitted.',
      '/chunks more [preset]': 'Selects an enabled More preset; defaults to 12 when omitted.',
      '/chunks reset': 'Returns to the server default for your current world.',
      '/chunks status [page]': 'Shows your preference and current view-distance state.',
      '/chunks info [page]': 'Explains server-sent chunks, client settings, and this guide.',
      '/chunks help [page]': 'Lists the commands and choices available to you.',
    },
    notes: [
      'Staff may change which presets are offered. Only the current choices are accepted, always within 4–16.',
      '`/chunks 32` is not supported. Simulation distance is managed separately by the server.',
      'Choosing Reset follows each world\'s default; it is not a promise of one fixed distance in every world.',
      'Wait for confirmation and the short cooldown before changing again. Contact staff if an operation stays unavailable.',
      'Staff can find permissions, placeholders and session controls in the public reference below.',
    ],
  },
  recordingmode: {
    staffDocument: 'recordingmode.md',
    summary: 'Quiet selected messages and requests while recording, with optional TPAuto.',
    intro: 'RecordingMode quiets selected messages, requests, tips, and map visibility while you record or stream.',
    guide: 'Use /recording to toggle your quiet settings. If staff have enabled the optional TPAuto module and granted you access, you can also opt in to automatically accepting supported incoming teleport requests.',
    aliases: ['/recordingmode'],
    quickStart: [
      'Use `/recording status` to review your quiet settings.',
      'Use `/recording` to toggle recording mode on before you start and off when you finish.',
      'Use `/recording tpauto status` to check your personal auto-accept preference when TPAuto is available. Existing `/tpauto` commands still work.',
    ],
    commandDescriptions: {
      '/recording': 'Toggles recording mode for your account.',
      '/recording tpauto status': 'Shows your own TPAuto preference.',
      '/recording tpauto on': 'Turns on automatic acceptance of supported incoming teleport requests.',
      '/recording tpauto off': 'Turns off automatic acceptance of incoming teleport requests.',
      '/recording tpauto toggle': 'Switches your saved TPAuto preference on or off.',
      '/recording tpauto reset': 'Restores your TPAuto preference to the server default.',
    },
    notes: [
      'TPAuto can accept any supported incoming request that the server allows. Enable it when you want that behavior.',
      'Use the [RecordingMode staff reference](/staff-reference/plugins/recordingmode/) for the module switch, permissions, and upgrade steps.',
    ],
  },
  schedulercheck: {
    summary: 'Owner-only CMI scheduler validator for YAML syntax, timing ranges, command risks, upcoming runs, safe toggles, created tasks, and Markdown reports.',
    intro: 'SchedulerCheck is a direct-console server-owner tool for checking CMI scheduler entries before a restart, after editing the scheduler file, or before adding a simple new scheduled task.',
    guide: 'There is no player-side command for SchedulerCheck. Server owners use it from direct console to check CMI scheduler YAML, review enabled and disabled entries, explain one entry, estimate upcoming fixed-time runs, export reports, safely toggle one schedule entry, or create a basic delay/daily schedule without opening the file system.',
    pageIntro: 'This page documents SchedulerCheck as a public staff/reference guide. It has no player-facing command and intentionally rejects in-game use and RCON.',
    audienceHeading: 'How Staff Use It',
    features: [
      'Run a YAML and value check before trusting a changed scheduler file.',
      'Catch invalid time values such as Hour: 31 or Minute: Five.',
      'List all, enabled, or disabled CMI scheduler entries.',
      'Inspect one scheduler entry by id when you need the full details.',
      'Explain one entry in plain language, including trigger details and command count.',
      'Estimate fixed-time PerformOn runs for the next 24 hours or 7 days.',
      'Export the latest check as full Markdown or compact Discord Markdown.',
      'Toggle one entry with Enabled: true or Enabled: false while logging the reason.',
      'Create a simple disabled delay or daily task from direct console.',
    ],
    quickStart: [
      'Open direct server console, not RCON and not in-game chat.',
      'Run `/_scheduler check` to scan the configured CMI scheduler file.',
      'Use `/_scheduler list enabled` or `/_scheduler list id Announcer` to review specific entries.',
      'Use `/_scheduler explain Announcer` when you want a plain-language summary.',
      'Run `/_scheduler export discord` when you want a compact Markdown report to share with staff.',
    ],
    commands: [
      '/_scheduler',
      '/_scheduler info',
      '/_scheduler help',
      '/_scheduler check',
      '/_scheduler scan',
      '/_scheduler explain <key>',
      '/_scheduler upcoming 24h|7d',
      '/_scheduler export',
      '/_scheduler export discord',
      '/_scheduler list [all|enabled|disabled]',
      '/_scheduler list id <key>',
      '/_scheduler set <key> [enabled] <true|false> [--reason <text>]',
      '/_scheduler create <key> delay <seconds> <true|false> --command <command> [--reason <text>]',
      '/_scheduler create <key> daily <hour> <minute> <true|false> --command <command> [--reason <text>]',
      '/_scheduler reload',
    ],
    examples: [
      '/_scheduler check',
      '/_scheduler export discord',
      '/_scheduler explain Announcer',
      '/_scheduler upcoming 24h',
      '/_scheduler list enabled',
      '/_scheduler list id Announcer',
      '/_scheduler set Announcer enabled false --reason noisy during maintenance',
      '/_scheduler create morningAnnouncer daily 6 0 false --command broadcast! Good morning from 1MoreBlock --reason draft test',
      '/_scheduler create pinataClear delay 600 false --command asFakeOp! pinata killall',
    ],
    commandTableExamples: {
      '/_scheduler explain <key>': '/_scheduler explain Announcer',
      '/_scheduler upcoming 24h|7d': '/_scheduler upcoming 24h',
      '/_scheduler set <key> [enabled] <true|false> [--reason <text>]': '/_scheduler set Announcer enabled false --reason noisy during maintenance',
      '/_scheduler create <key> delay <seconds> <true|false> --command <command> [--reason <text>]': '/_scheduler create pinataClear delay 600 false --command asFakeOp! pinata killall',
      '/_scheduler create <key> daily <hour> <minute> <true|false> --command <command> [--reason <text>]': '/_scheduler create morningAnnouncer daily 6 0 false --command broadcast! Good morning from 1MoreBlock --reason draft test',
    },
    commandDescriptions: {
      '/_scheduler': 'Shows the SchedulerCheck intro from direct console.',
      '/_scheduler info': 'Shows the SchedulerCheck intro and CMI scheduler documentation link.',
      '/_scheduler help': 'Shows command examples.',
      '/_scheduler check': 'Parses and validates the configured CMI scheduler file.',
      '/_scheduler scan': 'Alias for the scheduler check action.',
      '/_scheduler explain <key>': 'Shows a plain-language summary for one scheduler entry.',
      '/_scheduler upcoming 24h|7d': 'Estimates upcoming fixed-time PerformOn runs over the next day or week.',
      '/_scheduler export': 'Writes the latest check as Markdown, running a fresh check first when needed.',
      '/_scheduler export discord': 'Writes a compact Discord-friendly Markdown report.',
      '/_scheduler list [all|enabled|disabled]': 'Lists scheduler entries by state.',
      '/_scheduler list id <key>': 'Shows full details for one scheduler entry.',
      '/_scheduler set <key> [enabled] <true|false> [--reason <text>]': 'Sets one entry Enabled: true or false with a line-preserving edit and audit log entry.',
      '/_scheduler create <key> delay <seconds> <true|false> --command <command> [--reason <text>]': 'Appends a simple delay-based schedule entry, then reloads the YAML to verify it.',
      '/_scheduler create <key> daily <hour> <minute> <true|false> --command <command> [--reason <text>]': 'Appends a simple daily PerformOn schedule entry, then reloads the YAML to verify it.',
      '/_scheduler reload': 'Reloads SchedulerCheck config and messages.',
    },
    notes: [
      'A full /stop and server start is still the cleanest way to apply CMI scheduler file changes.',
      'You can try /cmi reload or /cmi schedule <key> for CMI-side testing, but do not treat that as a full restart.',
      'The scan warns about invalid booleans, invalid numbers, missing Commands on enabled schedules, risky command roots, unknown CMI specialized command prefixes, duplicate enabled schedules, common schedule-id typos, and enabled draft/test-style ids.',
      'Exports may include scheduler command lines, so review reports before posting them publicly.',
    ],
    includeInCommandIndex: false,
  },
  socialgatherings: {
    summary: 'Join small social activities around campfires, dinners, fishing, farms, markets, and other town spots.',
    intro: 'SocialGatherings rewards players for meeting up and doing small themed activities together. Some gatherings may happen around town builds such as campfires, dinner tables, beaches, markets, farms, or fishing spots.',
    features: [
      'Small themed group activities around campfires, dinners, fishing spots, farms, markets, beaches, and town builds.',
      'A gathering-type browser showing the social activities that are currently enabled.',
      'Nearby-area detection that explains whether the current location can host a gathering.',
      'Personal opt-in and opt-out controls for gathering participation.',
    ],
  },
  teammsg: {
    summary: 'Review staff-chat history and use the private notable channel through one consolidated staff tool.',
    intro: 'TeamMsg combines the existing 1MBStaffMsg and NotableMsg features while preserving their familiar staff-chat and private-channel commands.',
    guide: 'Authorized staff use `/s recent` to review recent CMI staff-chat messages and `/n` for the private notable or community-assistant channel. The parent `/teammsg` command reports lifecycle state and can isolate StaffMsg or NotableMsg without changing the other module.',
    pageIntro: 'This page explains the permission-gated TeamMsg commands used by authorized staff. It is not a normal player feature.',
    audienceHeading: 'How Staff Use It',
    features: [
      'Recent CMI staff-chat history through `/s recent` and its compatible forms.',
      'A private `/n` channel for notable and community-assistant groups.',
      'Persistent notable-channel mode and recent notable-message history.',
      'Independent StaffMsg and NotableMsg lifecycle controls.',
      'Compatibility with the existing commands, permissions, placeholders, and configuration from both former jars.',
    ],
    quickStart: [
      'Run `/teammsg status` to review the parent lifecycle and both module states.',
      'Use `/s recent` to review recent CMI staff-chat messages.',
      'Use `/n <message>` for the private notable channel when you are authorized.',
    ],
    commands: [
      '/teammsg status',
      '/teammsg module <staffmsg|notablemsg> <true|false>',
      '/s <message>',
      '/s recent [page]',
      '/n <message>',
      '/n',
      '/n toggle',
      '/n on',
      '/n off',
      '/n status',
      '/n recent [page]',
      '/n help [page]',
      '/n info',
    ],
    aliases: [
      '/staffmsg <message>',
      '/cmi staffmsg <message>',
      '/staffmsg recent [page]',
      '/cmi staffmsg recent [page]',
      '/1mbstaffmsg recent [page]',
    ],
    examples: [
      '/teammsg status',
      '/teammsg module staffmsg true',
      '/s Please check the spawn queue.',
      '/s recent 2',
      '/n Could someone check the spawn queue?',
      '/n on',
      '/n off',
      '/n status',
      '/n toggle',
      '/n recent 2',
      '/n help',
    ],
    commandTableExamples: {
      '/teammsg module <staffmsg|notablemsg> <true|false>': '/teammsg module staffmsg true',
      '/s <message>': '/s Please check the spawn queue.',
      '/s recent [page]': '/s recent 2',
      '/n <message>': '/n Could someone check the spawn queue?',
      '/n recent [page]': '/n recent 2',
    },
    commandDescriptions: {
      '/teammsg status': 'Shows the TeamMsg lifecycle and current StaffMsg and NotableMsg module states.',
      '/teammsg module <staffmsg|notablemsg> <true|false>': 'Enables or disables the selected hosted communication module.',
      '/s <message>': 'Sends a message through the existing CMI staff-chat workflow.',
      '/s recent [page]': 'Shows recent CMI staff-chat messages.',
      '/n <message>': 'Sends a message to the private notable channel.',
      '/n': 'Toggles persistent notable-channel mode.',
      '/n toggle': 'Toggles persistent notable-channel mode.',
      '/n on': 'Turns persistent notable-channel mode on.',
      '/n off': 'Turns persistent notable-channel mode off.',
      '/n status': 'Shows your current notable-channel mode.',
      '/n recent [page]': 'Shows recent notable-channel messages.',
      '/n help [page]': 'Shows the notable-channel commands available to you.',
      '/n info': 'Explains the private notable channel.',
    },
    notes: [
      'TeamMsg is permission-gated and intended for authorized staff.',
      'The existing `/s`, `/staffmsg`, `/cmi staffmsg`, `/1mbstaffmsg`, and `/n` workflows remain compatible.',
      'Do not load the former standalone 1MBStaffMsg or NotableMsg jars beside TeamMsg.',
    ],
    includeInCommandIndex: false,
  },
  votetokens: {
    summary: 'Trade vote tokens through safe menus, track tiers, and use eligible vote reward tools.',
    intro: 'VoteTokens gives players a safer menu for vote-token rewards. Open the menu to review trades, check progress, and use token tools when your account has access.',
    afterFeatures: voteTokenUpgradeGuide(),
  },
};

const FEATURE_BULLET_OVERRIDES = {
  '1mb-cmiapi-lib': [
    'A shared registry for feature names, categories, commands, permissions, placeholders, config paths, and support metadata.',
    'Common configuration, translations, MiniMessage output, pagination, and clickable help components.',
    'Shared UUID playerdata storage, cache ownership, and plugin-scoped cleanup tools.',
    'Hardened GUI holders, click protection, consistent navigation, and the global GUI theme.',
    'Shared permission checks, action rules, denial recording, and permission diagnosis helpers.',
    'Audit redaction, report helpers, placeholder registration, and reusable runtime counters.',
    'The /1mblib feature, debug, config, translation, and cleanup command surfaces used by staff; /1mbcmi remains a compatibility alias.',
  ],
  autosell: [
    'An opt-in AutoSell toggle with GUI controls for categories, individual materials, value filters, worlds, and notifications.',
    'A single-item selling shortcut through /autosell onlysell, plus corrected resource and building-item categories.',
    'Clear quest and milestone cards, optional reminders, and private support status through /autosell review.',
    'A top-row category control that turns all available items in the current category on with left-click or off with right-click across every material page.',
    'An adjacent item view that filters the category to all available items, only off items, or only on items, with a glint on enabled choices for quick scanning.',
    'Pure-vanilla item checks that protect the hotbar, offhand, armor, named items, custom items, and blocked materials.',
    'Delayed batch selling with a preview, exact-stack recheck, server economy payment, and item refund if payment fails.',
    'Daily sell caps, inventory-full triggering, recent sale results, and quick blacklist actions from warnings.',
    'Broker levels, milestones, sell chains, streak bonuses, and personal category and material statistics.',
    'Daily and weekly quests with visible progress and claimable rewards.',
    'AutoSell happy-hour boosts that can also appear in /rate.',
    'Chunk-change and overheat safeguards that reduce repetitive automated farming.',
  ],
  birthdaylanterns: [
    'Collectible lantern keepsakes for birthdays, player anniversaries, and 1MoreBlock server milestones.',
    'A /birthday GUI for claimable lanterns, status, presets, greetings, guestbook entries, and mail.',
    'Strict birthday setup with visibility controls and configurable celebration effects.',
    'Particle and sound presets for personal birthday celebrations.',
    'Finite wish charges on marked lantern items, with clear remaining-use details.',
    'Personalized celebration mail and guestbook messages with input limits and safety checks.',
    'Server-marked item identity, claim history, and optional configured reward commands.',
  ],
  collect: [
    'A seasonal event GUI with current-week items, safe inventory-scanned submissions, event status, and reward access.',
    'Personal daily, weekly, monthly, all-event, streak, and best-score progress.',
    'Capped Lucky Finds that can add rare virtual bonus progress during valid submissions.',
    'Community progress and personal milestone goals.',
    'Daily, weekly, monthly, and all-event leaderboards with highlighted top-three players.',
    'Hidden future weeks so upcoming event content stays a surprise.',
    'Server-marked keepsake rewards and a duplicate reward exchange.',
    'Claim pages for participation, streak, milestone, and leaderboard rewards.',
  ],
  discordchat: [
    'DiscordChat EXP for meaningful linked-account activity in the DiscordSRV server-chat bridge.',
    'Automatic floor conversion of complete EXP units into spendable points, with streak milestones adding separate bonus points.',
    'A GUI with personal status, tracked activity, community pulse, milestones, history, and public top lists.',
    'Two-step point reward confirmations, per-reward cooldowns, and safe point-funded item tools.',
    'Temporary community XP bonus windows that can also appear in /rate.',
    'Unlockable chat prefix and suffix presets.',
    'Personal controls for Discord reminders and public milestone celebrations.',
    'Linked-account guidance, first-Discord participation feedback, and privacy-aware progress tracking.',
  ],
  emotemenu: [
    'A searchable /emotes GUI for the server emote commands already available to the player.',
    'Clickable emote entries with plain descriptions and the exact command shape.',
    'Paginated chat lists for players who prefer commands over a GUI.',
    'Online-player pickers for emotes with optional or required targets.',
    'Safe handling for emotes that need non-player arguments.',
    'A Main Menu shortcut when the Menu plugin is installed and enabled.',
  ],
  exchange: [
    'A menu of configured exchanges for seasonal events, vote-token hand-ins, kit unlocks, and resource turn-ins.',
    'Trades that can require exact items, money, EXP levels, or a combination of requirements.',
    'Command-based rewards that run only after the exchange requirements pass.',
    'One-time, repeatable, and limited-use exchanges with per-player usage tracking.',
    'Category pages, date windows, world restrictions, and permission-gated entries when configured.',
    'Optional hiding of completed exchanges so the normal menu stays focused on usable trades.',
  ],
  forage: [
    'Curated Forage tools with tool soul XP, tiers, durability, and family-specific gathering actions.',
    'Player XP, Forage Points, levels, skill branches, milestones, and read-only top boards.',
    'Daily, weekly, and monthly quests with ready-to-claim reward views.',
    'Camp-only tool upgrades, diamond refinement, controlled enchants, and Repair & Merge.',
    'Camp turn-ins for eligible plain vanilla forage items.',
    'Multi-tier Forage Dust crafting with bounded growth pulses and rare treasure outcomes.',
    'Chunk exhaustion, daily caps, source-family rules, and other anti-farm protections.',
    'Camp-ready feedback, tool explanations, personal stats, tips, and progress placeholders.',
  ],
  bentobox: [
    'One menu system for OneBlock, ChunkBlock, SkyBlock, AcidIsland, CaveBlock, and SkyGrid.',
    'Automatic current-world detection with a game-type index when no island world is detected.',
    'Core island actions for travel, creation, teams, information, help, top lists, kits, and daily shops.',
    'Addon buttons for warps, challenges, levels, biomes, generators, borders, and other installed BentoBox features.',
    'Per-game-type button visibility based on installed and enabled BentoBox addons.',
    'A confirmation screen for destructive island reset actions when reset is enabled.',
    'Back-to-index navigation for switching between configured game types.',
  ],
  journeymap: [
    'Playtime eras and badges that show where a player is in the long-term server journey.',
    'A milestone list with earned goals, the next target, and remaining playtime.',
    'Optional one-time rewards for completed milestones.',
    'Manual claiming or automatic reward delivery, depending on server configuration.',
    'Personal status, milestone, reward, claim, and refresh commands.',
    'Persistent maximum playtime and milestone history in shared playerdata.',
  ],
  kitstreaks: [
    'Per-kit claim streaks for configured daily, starter, event, or other tracked kits.',
    'Milestone calendars with common 7, 14, 21, 28, and 365 day goals.',
    'Clear streak health states such as safe today, due today, grace, or missed.',
    'Claim history, current and longest streaks, and next-milestone progress.',
    'Optional milestone rewards with claim-based or automatic delivery.',
    'A whitelist for tracked kits so unrelated reward kits do not affect streaks.',
    'Player status, milestone, reward, and refresh views.',
  ],
  lavaboots: [
    'Finite server-marked boots that provide short lava movement assistance and fire-resistance windows.',
    'Five configured levels, including rare event tiers with lava vision.',
    'Stored charge that drains only while the boots are actively helping in lava.',
    'Offhand magma cream or fire charges as optional fuel while in lava.',
    'Real leather-boot durability loss alongside the separate charge supply.',
    'Dyed themes and profile information visible through /lavaboots.',
    'Repair, anvil, enchant, smithing, grindstone, and common repair-command guards that keep the item finite.',
  ],
  menu: [
    'A main /menu GUI for discovering worlds, travel, homes, kits, economy, progression, events, and server information.',
    'Feature buttons with a title, short description, direct command, and click hint.',
    'Automatic staggered layout and pagination when more buttons are enabled.',
    'Live player stats, server information, smart-home navigation, and a consistent close button.',
    'Automatic visibility checks so disabled or missing feature plugins do not leave dead buttons.',
    'Back-button support that lets other server GUIs return players to the main menu safely.',
  ],
  mobhat: [
    'Cosmetic hats from supported mob types, including Bat, Fox and Cat when enabled and unlocked.',
    'Direct selection, target-based selection, and optional /hat mob alias support.',
    'Baby variants and modern entity scale handling where the mob supports them.',
    'World restrictions and optional empty-inventory-slot requirements.',
    'Experimental shoulder and back offsets for controlled testing when enabled.',
    'Automatic cleanup on quit, death, world change, dismount, plugin disable, or stale state.',
  ],
  passportdiscovery: [
    'One discovery passport for worlds, warps, visits, biomes, blocks, items, consumables, tools, weapons, armor, kills, mounts, and exploration.',
    'Automatic stamps from normal gameplay events with each discovery type independently configurable.',
    'Status, known, missing, recent, detailed entry, and per-type statistics views.',
    'Personal collection pacing controls and progress-message preferences.',
    'Public top lists for overall progress or one discovery type.',
    'One-time completion rewards plus generic stamp credits for continued completed-passport activity.',
    'Stamp-credit trades for configured reward boxes.',
    'Shared UUID playerdata so long-lived discovery progress survives restarts.',
  ],
  recordingmode: [
    'A personal recording mode that temporarily quiets selected private messages, requests, tips, and visibility surfaces.',
    'Per-channel settings so players can decide what remains enabled while recording or streaming.',
    'Automatic capture and restoration of the previous server message and request settings.',
    'Persistent personal preferences in shared playerdata.',
    'A clickable status panel showing the current recording state and each channel preference.',
    'An optional TPAuto preference for supported incoming teleport requests. Muting TPA during recording pauses automatic acceptance and keeps the saved preference.',
  ],
  refer: [
    'A two-step referral request and confirmation flow between two players.',
    'Playtime eligibility checks for both the referrer and the referred player.',
    'Duplicate-claim protection and expiring pending requests.',
    'Separate configured rewards or permission markers for each participant.',
    'Status, accept, deny, and cancel controls for an active referral request.',
  ],
  scheduledtips: [
    'Clickable scheduled tips chosen separately for your world, permissions and recorded playtime.',
    'More introductory topics for newcomers without increasing message frequency.',
    'A /tips menu with a catalogue, visibility explanations and preference recovery.',
    'Individual hiding after the configured qualifying-chat threshold, at least 12 views.',
    'Optional purchased skips with a price preview and confirmation; free /guidance quiet controls remain available.',
    'Live booster reminders and saved preferences, with unavailable activities excluded.',
  ],
  sellstreaks: [
    'Daily tracking for sell events, item totals, payments, unique materials, and material variety.',
    'Variety reward thresholds that encourage selling more than one repeated material.',
    'Daily market goals for specific materials with visible completion progress.',
    'Automatic daily resets and persistent lifetime progress.',
    'A configurable daily reward cap and one-item spam protection.',
    'Personal status, current goals, next reward threshold, and public top lists.',
  ],
  spawners: [
    'A tiered CMI spawner shop GUI with friendly, hostile, event, and companion-oriented categories.',
    'Paper entity discovery, spawn-egg icons, availability glints, and blocked utility-entity filtering.',
    'Price, balance, permission, event-window, personal-limit, and stock checks before purchase.',
    'A confirmation screen before money is withdrawn and a spawner is granted.',
    'Annual event purchase limits with personal event progress and remaining stock.',
    'Per-spawner disables, price overrides, category moves, and future group/tier presentation.',
    'A restricted administrative browser for entries hidden from normal players.',
    'Safe scaffolding for a future sell-to-server section, disabled by default.',
  ],
  todo: [
    'A private per-player list for building tasks, shopping notes, repayment reminders, and other short ideas.',
    'Add, list, page, view, edit, search, complete, reopen, and remove actions.',
    'Separate open and completed views with newest-first or oldest-first sorting.',
    'Confirmation before deleting one entry and a separate clear-completed action.',
    'Sharing one selected todo entry with another player.',
    'Configurable open-item limits with permission-based larger limits.',
    'Persistent lifetime completion counts for milestones and placeholders.',
  ],
  visit: [
    'One hidden personal visit warp that other players can use through /visit <player>.',
    'A public visit browser with owner messages and strict player-name lookup.',
    'Personal controls for visit visibility, offline visits, cooldowns, and optional money settings.',
    'Perked arrival titles, subtitles, particles, and sounds.',
    'A readable settings status page with clickable quick toggles.',
    'Persistent visit statistics and public top lists.',
    'Safe server-warp integration that keeps visit destinations out of normal warp lists.',
  ],
  votetokens: [
    'A vote-token trade index with safe menus and confirmation before a trade.',
    'Tier and layer progression that unlocks later trades after first-time completions.',
    'A read-only progress tree with clear complete, in-progress, unlocked, locked, and disabled states.',
    'Direct access to /vote and the server vote-item information page.',
    'Locked-trade explanations showing exactly what is still missing.',
    'Extra-token tools for upgrading eligible vote reward items.',
    'Server-marked reward identity so only eligible vote items can use the tools.',
    'Personal progress, completed trade history, and available reward views.',
  ],
  cmiprobe: [
    'Read-only checks for CMI, CMILib, selected managers, and expected plugin dependencies.',
    'Discovery of selected CMI custom event classes and registered listeners.',
    'Command registration checks for required server and feature commands.',
    'Online-player state snapshots for invulnerability, flight, health, AFK, and related support clues.',
    'A temporary join-state watcher for delayed state changes caused by another plugin.',
    'Compact status and report output for centralized or local test templates.',
  ],
  consolenoiserouter: [
    'Classification of CMI console messages into ignored noise, information, debug, warnings, errors, alerts, and unknown entries.',
    'Strict configured patterns with sanitized recent-message storage.',
    'Per-level recent and lifetime counters.',
    'Paginated recent views with level filters, sequence inspection, and safe text search.',
    'Dry-run classification testing for a sample message.',
    'Bounded support dumps without changing gameplay or console behavior.',
  ],
  endcrystals: [
    'Protection for blocks against destructive end crystal explosion edits and drops.',
    'Protection for configured decorative entities, display entities, dropped items, boats, and minecarts near crystal explosions.',
    'Optional prevention of direct player and player-projectile crystal breaking.',
    'A separate End-world setting that can preserve normal dragon-fight crystal behavior.',
    'Explicit break-bypass permission and live staff toggles for the protection layers.',
    'Runtime counters and status views for protected explosions and break attempts.',
  ],
  eventrecorder: [
    'Opt-in recording for selected CMI custom event groups on test servers.',
    'Optional discovery recording for every available CMI event class.',
    'Explicitly enabled CMILib and Paper logger-line recording.',
    'A bounded recent event buffer with event filters, pagination, search, and sequence inspection.',
    'Per-event recent and total counters with cancellation, async, player, and safe field context.',
    'Sanitized debug-file dumps and cache cleanup for test-session evidence.',
  ],
  permissionprobe: [
    'Read-only effective permission checks for online and cached offline players.',
    'LuckPerms source traces for exact, wildcard, user, group, inherited, temporary, and context-tagged nodes.',
    'Feature, player, group, command, and context access summaries.',
    'Player-to-player and group-to-group permission comparisons.',
    'Expected-profile checks plus broad wildcard and orphan-node scans.',
    'Passive denied-check recording and temporary live watch windows.',
    'GitHub-table and Discord-friendly Markdown exports for each diagnostic view.',
    'Strict owner-only access without changing permissions or player data.',
  ],
  servercheck: [
    'A searchable inventory of loaded plugins, versions, enabled state, and curated project links.',
    'Declared dependency reports with required and optional dependents, indirect required chains, aliases, and load-order references.',
    'A tested Java, Paper, CMI, CMILib, and dependency compatibility gate.',
    'Plugin and server summaries for post-update support checks.',
    'A persistent plugin inventory database with optional refresh behavior.',
    'Manual source, download, documentation, and support URL curation.',
    'URL audits that highlight missing or malformed project links.',
    'Full Markdown and compact Discord-friendly export reports.',
    'Startup, folder, and read-only Paper safety diagnostics.',
    'Explicit post-update smoke checks for commands, placeholders, integrations, and version compatibility.',
    'Loaded hopper hotspot scans, trend tracking, and retained evidence.',
    'Spark performance snapshots and a shared controller for explicit profiles.',
  ],
  potions: [
    'A locked staff forge for normal, splash, and lingering custom event potions.',
    'Configured potion effects, levels, durations, money or EXP costs, success messages, and sounds.',
    'Fourteen themed title and lore variants plus reusable particle presets.',
    'Collection bundles for event sets and museum-style collecting.',
    'Server-marked item identity with snapshotted effects and drink costs.',
    'Runtime enable and disable controls that can block already-created marked potions by id.',
    'A player-safe /potions inspection command for the marked item held in either hand.',
    'GUI and command editing for safe potion-definition fields without rewriting existing items.',
  ],
  staffcenter: [
    'A read-only player dashboard with summary, moderation, economy, location, home, or combined sections.',
    'Online state, UUID, names, AFK, vanish, jail, mute, balance, warnings, playtime, and rank context where available.',
    'Permission-separated access to sensitive moderation, economy, location, and home details.',
    'Recent lookup history with section filters, search, and per-section counters.',
    'Support dumps for reviewed lookup records.',
    'CMI, CMILib, PlaceholderAPI, LuckPerms, and Vault hook status.',
    'Console-friendly text output without punishment actions.',
    'WarningLens inspection for CMI warnings, active punishments, and recent observed moderation events.',
    'Profile review for Java and Bedrock identities, known names, staff notes, and Markdown exports.',
    'Separate permissions for moderation reasons, IP signals, and public ban-list review.',
  ],
  worthaudit: [
    'CMI worth reviews for Paper recipes and supported vanilla villager trades.',
    'Observed CMI sales and comparisons with current worth values.',
    'ShopGUI+ listings and price differences with Markdown and YAML previews.',
  ],
  upgrade: [
    'Join-time suggestions when a player appears eligible for the next configured LuckPerms group.',
    'Read-only inspect, simulate, path, and explanation tools that reuse the real transition rules.',
    'An online-player review queue GUI with fresh eligibility checks.',
    'Explicit confirmation and a second safety check immediately before applying an upgrade.',
    'A configurable managed-group ladder with disabled future transitions until staff enables them.',
    'Optional cosmetic rewards, promotion effects, mail, and Discord-link reminders.',
    'Audited, permission-separated notification, review, simulation, and apply access.',
  ],
};

const PLAYER_COMMANDS = [
  ['/next', 'Find an activity to continue, an earned reward to review, or something new to try.'],
  ['/guidance', 'Choose hint frequency, chat or action bar, and hide or postpone individual topics.'],
  ['/next focus', 'Review your pinned goal, progress and display controls.'],
  ['/next guide', 'Open short activity introductions that remember completed steps.'],
  ['/next welcome', 'Request a compact summary of useful activities to resume.'],
  ['/menu', 'Open the main server menu and find common server features.'],
  ['/visit', 'Manage your public visit spot and visit other players when available.'],
  ['/nick', 'Pick a safer nickname style from the curated nickname picker.'],
  ['/birthday', 'Manage birthday and server-anniversary lantern rewards.'],
  ['/recording', 'Quiet selected messages while recording or streaming.'],
  ['/emotes', 'Browse server emotes when the feature is available to you.'],
  ['/discordchat', 'See Discord chat engagement and linked-account rewards when enabled.'],
  ['/votetokens', 'Review vote-token reward trades and safe reward tools.'],
];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll('{', '&#123;')
    .replaceAll('}', '&#125;')
    .trim();
}

function formatCommandDescription(value) {
  return escapeHtml(value).replaceAll(
    'the server rules',
    'the <a href="https://rules.1moreblock.com/">server rules</a>',
  );
}

function formatCommand(value) {
  return escapeHtml(value)
    .replaceAll('--', '<span>-</span><span>-</span>')
    .replaceAll('|', '|<wbr />');
}

function uniqueValues(values) {
  const seen = new Set();
  const unique = [];
  for (const value of values) {
    const key = value.toLowerCase();
    if (seen.has(key)) {
      continue;
    }
    seen.add(key);
    unique.push(value);
  }
  return unique;
}

function sentenceCase(value) {
  if (!value) {
    return value;
  }
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function clampText(value, maxLength = 220) {
  if (value.length <= maxLength) {
    return value;
  }
  const trimmed = value.slice(0, maxLength - 3);
  const lastSpace = trimmed.lastIndexOf(' ');
  return `${trimmed.slice(0, lastSpace > 80 ? lastSpace : trimmed.length)}...`;
}

function friendlyText(value) {
  const cleaned = cleanMarkdownCell(value)
    .replace(/^[-*]\s+/, '')
    .replace(/^\d+\.\s+/, '')
    .replace(/through CMI from console/gi, 'through the server safely')
    .replace(/through CMI/gi, 'through the server')
    .replace(/CMI's teleport handler/gi, 'the server teleport system')
    .replace(/checks NameMC's public API asynchronously/gi, 'checks the NameMC like in the background')
    .replace(/one-time reward commands/gi, 'one-time rewards')
    .replace(/disabled-emote admin review,?\s*/gi, '')
    .replace(/,\s*and admin control[^.]+/gi, '')
    .replace(/admin control[^.]+/gi, '')
    .replace(/1MB-CMIAPI replacement for the standalone [^.]+/gi, 'safer server version of an older feature')
    .replace(/stores state in shared [^.]+/gi, 'remembers each player safely')
    .replace(/uses the same [^.]+ patterns as the rest of the [^.]+/gi, 'uses the normal server style')
    .replace(/\bCMI-backed\b/gi, 'server-backed')
    .replace(/\bCMI warps\b/gi, 'server warps')
    .replace(/\bCMI warp\b/gi, 'server warp')
    .replace(/\bCMI sell\b/gi, 'server sell')
    .replace(/\bCMI private-message\b/gi, 'private-message')
    .replace(/\bCMI nickname\b/gi, 'server nickname')
    .replace(/\bCMI nicknames\b/gi, 'server nicknames')
    .replace(/\bCMI mail\b/gi, 'server mail')
    .replace(/\bCMI\b/g, 'server')
    .replace(/\bPlaceholderAPI\b/g, 'server')
    .replace(/\bLuckPerms\b/g, 'server group')
    .replace(/\bPaper PersistentDataContainer data\b/gi, 'server item data')
    .replace(/\bPersistentDataContainer\b/gi, 'server item data')
    .replace(/\bPDC\b/g, 'server item data')
    .replace(/\bCMILib\b/g, 'server library')
    .replace(/\bPaper\b/g, 'server')
    .replace(/\bserver\/server\b/g, 'server')
    .replace(/\s+/g, ' ')
    .trim();
  const sentences = cleaned
    .split(/(?<=[.!?])\s+/)
    .filter((sentence) => ![' staff ', 'staff ', ' admin ', 'admin ', ' console ', 'console '].some((blocked) => ` ${sentence.toLowerCase()}`.includes(blocked)))
    .join(' ')
    .trim();
  return sentenceCase(sentences || cleaned);
}

function markdownList(items, curated = false) {
  if (!items.length) {
    return '- More player-facing details will be added here as the feature guide grows.';
  }
  return items.map((item) => {
    const text = curated ? item.replace(/\s+/g, ' ').trim() : friendlyText(item);
    return `- ${escapeHtml(clampText(text))}`;
  }).join('\n');
}

function featureList(items) {
  if (!items.length) {
    return '- No currently available features are documented yet.';
  }
  return items.map((item) => `- ${escapeHtml(clampText(item, 360))}`).join('\n');
}

function numberedList(items) {
  return items.map((item, index) => `${index + 1}. ${item}`).join('\n');
}

function parsePlugins(markdown) {
  return markdown
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => line.startsWith('| ') && line.includes('](') && !line.includes('---'))
    .map((line) => {
      const cells = line.slice(1, -1).split('|').map((cell) => cell.trim());
      const match = cells[1]?.match(/\[([^\]]+)]\(([^)]+)\)/);
      if (!match) {
        return null;
      }
      return {
        category: cells[0],
        name: match[1],
        file: match[2],
        purpose: cells[2] ?? '',
      };
    })
    .filter(Boolean);
}

function slugFromFile(file) {
  return path.basename(file, '.md').toLowerCase();
}

function audienceInfo(plugin) {
  if (plugin.category === 'Player Fun') {
    return {
      heading: 'How Players Use It',
      description: `Learn what ${plugin.name} does, how to use it, and which public commands are available.`,
      pageIntro: `This page introduces ${plugin.name} from a public server-docs point of view. It focuses on what the feature does in-game, how to get started when you have access, and which commands are useful.`,
      fallbackWithCommand: `The sections below explain what ${plugin.name} is for, which commands players can try, and what to expect when your account has access.`,
      fallbackWithoutCommand: `Use this page as a friendly guide to ${plugin.name}. It explains what the feature is for and what players can try in-game when their account has access.`,
      noCommands: 'No player-facing commands are listed for this plugin yet.',
    };
  }
  if (plugin.category === 'Generic / Dev') {
    return {
      heading: 'How Testers Use It',
      description: `Learn what ${plugin.name} checks, how testers use it, and which public test commands are available.`,
      pageIntro: `This page introduces ${plugin.name} as a public testing guide. It focuses on what the tool checks, how testers get started, and which commands are useful on an authorized test server.`,
      fallbackWithCommand: `The sections below explain what ${plugin.name} checks, which commands authorized testers can use, and what its output means.`,
      fallbackWithoutCommand: `Use this page as a public testing guide to ${plugin.name}. It explains what the tool checks and how it supports development or compatibility testing.`,
      noCommands: 'No public tester commands are listed for this plugin yet.',
    };
  }
  if (plugin.category === 'Shared Library') {
    const sharedLibraryName = '1MB Library Core';
    return {
      heading: 'How The Server Uses It',
      description: `Learn which shared services ${sharedLibraryName} provides to the 1MoreBlock Feature Plugins.`,
      pageIntro: `This page introduces ${sharedLibraryName} as the shared runtime behind the 1MoreBlock Feature Plugins. It focuses on common services and the staff-facing tools that support those features.`,
      fallbackWithCommand: `The sections below explain which services ${sharedLibraryName} provides and which shared staff commands are available.`,
      fallbackWithoutCommand: `Use this page as a public reference for the common services ${sharedLibraryName} provides to the Feature Plugins.`,
      noCommands: 'No public shared-library commands are listed yet.',
    };
  }
  return {
    heading: 'How Staff Use It',
    description: `Learn what ${plugin.name} does, how staff use it, and which public staff commands are available.`,
    pageIntro: `This page introduces ${plugin.name} as a public staff guide. It focuses on what the tool does, how authorized staff get started, and which commands are useful.`,
    fallbackWithCommand: `The sections below explain what ${plugin.name} is for, which commands authorized staff can use, and what its output means.`,
    fallbackWithoutCommand: `Use this page as a public staff guide to ${plugin.name}. It explains what the tool does and how authorized staff use it.`,
    noCommands: 'No public staff commands are listed for this plugin yet.',
  };
}

function normalizeHeading(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function extractSection(markdown, headingNames) {
  const wanted = new Set(headingNames.map(normalizeHeading));
  const lines = markdown.split('\n');
  let start = -1;
  let level = 0;
  for (let index = 0; index < lines.length; index++) {
    const match = lines[index].match(/^(#{2,6})\s+(.+?)\s*$/);
    if (!match) {
      continue;
    }
    if (wanted.has(normalizeHeading(match[2]))) {
      start = index + 1;
      level = match[1].length;
      break;
    }
  }
  if (start < 0) {
    return '';
  }
  let end = lines.length;
  for (let index = start; index < lines.length; index++) {
    const match = lines[index].match(/^(#{2,6})\s+/);
    if (match && match[1].length <= level) {
      end = index;
      break;
    }
  }
  return lines.slice(start, end).join('\n').trim();
}

function firstParagraph(section) {
  return section
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .find((part) => part && !part.startsWith('```') && !part.startsWith('- ') && !part.startsWith('|'))
    ?.replace(/\s+/g, ' ')
    .trim() ?? '';
}

function paragraphs(section) {
  return section
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter((part) => part
      && !part.startsWith('```')
      && !part.startsWith('- ')
      && !part.startsWith('|')
      && !part.startsWith('#'))
    .map((part) => part.replace(/\s+/g, ' ').trim());
}

function extractListItems(section) {
  return section
    .split('\n')
    .map((line) => line.trim())
    .map((line) => line.match(/^[-*]\s+(.+)$/)?.[1] ?? line.match(/^\d+\.\s+(.+)$/)?.[1] ?? '')
    .filter(Boolean);
}

function isPlayerFacingText(value) {
  const text = friendlyText(value);
  const lower = text.toLowerCase();
  if (text.length < 16 || text.length > 320) {
    return false;
  }
  return ![
    '/1mblib',
    '/1mbcmi',
    '/_',
    ' admin ',
    'admin-only',
    ' staff ',
    'staff-only',
    ' debug',
    ' permission',
    ' placeholder',
    ' config',
    ' yml',
    '.yml',
    'plugin.yml',
    ' data folder',
    ' feature folder',
    ' database',
    ' sqlite',
    ' log file',
    ' logs/',
    'plugins/',
    ' listener',
    'listen to',
    'cmiplayer',
    'itemsellevent',
    ' long-lived',
    'stores ',
    'reset player',
    ' load ',
    ' save ',
    ' read server',
    ' worth values',
    ' records in',
    'statistic.',
    'papi',
    'eligibility.',
    'require-not',
    'display name',
    'item amount',
    'server-side issue id',
    'finite charges',
    'material, color',
    ' source',
    ' console',
    ' installed',
    ' operator',
    ' reload',
    ' inspect',
    ' testing',
    ' smoke test',
    ' dependency',
    ' api',
    ' hook',
    ' migration',
    ' setup',
    ' register command',
    ' shared library',
    ' direct server',
    ' rcon',
    ' luckperms',
    ' vault',
  ].some((blocked) => lower.includes(blocked));
}

function introParagraph(markdown, plugin) {
  const purpose = firstParagraph(extractSection(markdown, ['Purpose']));
  const titleless = markdown.replace(/^#\s+.+?\n+/, '');
  const first = firstParagraph(titleless);
  const candidates = [purpose, first, plugin.purpose].map(friendlyText).filter(Boolean).map((value) => clampText(value, 300));
  return candidates.find(isPlayerFacingText) ?? candidates.at(-1) ?? plugin.purpose;
}

function guideParagraphs(markdown, plugin, commandData) {
  const sections = [
    extractSection(markdown, ['Player Experience']),
    extractSection(markdown, ['Player Flow']),
    extractSection(markdown, ['Player Guide']),
    extractSection(markdown, ['How Players Use It']),
  ].filter(Boolean);
  const selected = sections
    .flatMap(paragraphs)
    .map(friendlyText)
    .filter(isPlayerFacingText)
    .slice(0, 2);
  if (selected.length) {
    return selected.map((paragraph) => escapeHtml(paragraph)).join('\n\n');
  }
  const audience = audienceInfo(plugin);
  const root = commandData.samples.find(command => !command.includes(' ')) ?? commandData.samples[0];
  if (root) {
    return escapeHtml(`Start with ${root}. ${audience.fallbackWithCommand}`);
  }
  return escapeHtml(audience.fallbackWithoutCommand);
}

function fallbackPlayerBullets(plugin, commandData) {
  const commands = commandData.samples;
  const root = commands.find((command) => commandParts(command).length === 1);
  const status = commands.find((command) => commandParts(command)[1]?.toLowerCase() === 'status');
  const top = commands.find((command) => commandParts(command)[1]?.toLowerCase() === 'top');
  const set = commands.find((command) => commandParts(command)[1]?.toLowerCase() === 'set');
  const list = commands.find((command) => commandParts(command)[1]?.toLowerCase() === 'list');
  return uniqueValues([
    root ? `Open or view ${plugin.name} with ${root}.` : '',
    status ? `Check your own ${plugin.name} progress or settings with ${status}.` : '',
    set ? `Update your own ${plugin.name} settings with commands such as ${set}.` : '',
    list ? `Browse available ${plugin.name} entries with ${list}.` : '',
    top ? `View public ${plugin.name} rankings with ${top}.` : '',
  ].filter(Boolean));
}

function publicFeatureText(value, plugin) {
  if (plugin.category === 'Player Fun') {
    return friendlyText(value);
  }
  return sentenceCase(cleanMarkdownCell(value)
    .replace(/^[-*]\s+/, '')
    .replace(/^\d+\.\s+/, '')
    .replace(/\s+/g, ' ')
    .trim());
}

function isPublicFeatureText(value, plugin) {
  if (plugin.category === 'Player Fun') {
    return isPlayerFacingText(value);
  }
  const lower = value.toLowerCase();
  return value.length >= 16
    && value.length <= 420
    && !lower.includes('register command, permission, placeholder')
    && !lower.includes('1mb-cmiapi-lib');
}

function featureBulletItems(plugin, markdown, commandData) {
  const sectionNames = [
    'Player Experience',
    'Player Flow',
    'Player Guide',
    'How Players Use It',
    'Available Features',
    'Features',
    'How Streaks Work',
    'Behavior',
    'Tier Rules',
    'Tools Page',
    'Plain Mode',
    'Legacy Nickname Migration',
    'Default Gathering Types',
    'Fair Alternatives For Players Who Cannot Vote',
  ];
  const items = sectionNames
    .map((name) => extractSection(markdown, [name]))
    .filter(Boolean)
    .flatMap(extractListItems)
    .map((item) => publicFeatureText(item, plugin))
    .filter((item) => isPublicFeatureText(item, plugin));
  if (items.length >= 3) {
    return uniqueValues(items).slice(0, 8);
  }
  return fallbackPlayerBullets(plugin, commandData);
}

function quickStartSteps(plugin, commandData) {
  const commands = commandData.samples;
  if (!commands.length) {
    if (plugin.category === 'Shared Library') {
      return [
        'Review the available shared services above to understand what the feature plugins receive from the library.',
        'Open the full reference before using shared staff, config, data, or cleanup tooling.',
      ];
    }
    if (plugin.category === 'Generic / Dev') {
      return [
        'Review the available checks above and confirm the tool belongs on the authorized test server.',
        'Check the public reference for the available diagnostics and access requirements.',
      ];
    }
    if (plugin.category !== 'Player Fun') {
      return [
        'Review the available staff features above and confirm the tool is appropriate for the current task.',
        'Check the public reference for commands and access requirements.',
      ];
    }
    return [
      `Open the feature from the server menu when it is available.`,
      `Check the feature page again later as more player-facing details are added.`,
    ];
  }
  const root = commands.find((command) => commandParts(command).length === 1) ?? commands[0];
  const status = commands.find((command) => commandParts(command)[1]?.toLowerCase() === 'status');
  const help = commands.find((command) => commandParts(command)[1]?.toLowerCase() === 'help' || commandParts(command)[1]?.toLowerCase() === 'info');
  const action = commands.find((command) => ![root, status, help].includes(command));
  return uniqueValues([
    `Start with \`${root}\` to open or view ${plugin.name}.`,
    status && status !== root ? `Use \`${status}\` to check your current progress, settings, or state.` : '',
    help && help !== root ? `Use \`${help}\` when you want the in-game help or a short explanation.` : '',
    action ? `Try \`${action}\` when you are ready to use one of the feature actions.` : '',
  ].filter(Boolean));
}

function goodToKnow(plugin, commandData) {
  if (plugin.category === 'Shared Library') {
    return [
      'This is shared server infrastructure, not a normal player-facing feature.',
      'Feature plugins depend on these services, so staff should review the full reference before changing shared config or data.',
    ];
  }
  if (plugin.category === 'Generic / Dev') {
    return [
      'This is a permission-gated testing or development tool, not a normal player feature.',
      'Use it only on an authorized server and review the full reference before running diagnostics or exports.',
    ];
  }
  if (plugin.category !== 'Player Fun') {
    return [
      'This is a permission-gated staff or server-management feature, not a normal player feature.',
      'Review the full reference before changing settings or using any command that can write data.',
    ];
  }
  const notes = [
    'Some commands may be hidden until your group, event progress, or unlocks allow them.',
    'If a command opens a menu, follow the buttons in-game; the website is only the learning guide.',
  ];
  if (commandData.playerAliases.length) {
    notes.push(`You may also see ${commandData.playerAliases.map((alias) => `\`${alias}\``).join(' or ')} as a shortcut.`);
  }
  if (commandData.playerCommands.some((command) => command.includes('top'))) {
    notes.push('Top lists and leaderboards are public-facing progress views when the feature enables them.');
  }
  if (commandData.playerCommands.some((command) => command.includes('set'))) {
    notes.push('Settings commands only change your own player preferences unless the page says otherwise.');
  }
  if (plugin.name.toLowerCase().includes('nick')) {
    notes.push('Nicknames are intentionally more limited than raw color-code nicknames, so names stay readable and recognizable.');
  }
  return notes;
}

function codeBlocks(section) {
  const blocks = [];
  const regex = /```[a-zA-Z0-9_-]*\n([\s\S]*?)```/g;
  let match;
  while ((match = regex.exec(section)) !== null) {
    const before = section.slice(0, match.index).split('\n').map((line) => line.trim()).filter(Boolean);
    const label = before.at(-1)?.replace(/:$/, '') ?? '';
    const lines = match[1]
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.startsWith('/'));
    blocks.push({ label, lines });
  }
  return blocks;
}

function isLikelyPlayerCommand(command) {
  const value = command.toLowerCase();
  if ([
    '/forage inspect', '/shops inspect', '/shops create <amount> <buy-price> <sell-price>',
    '/shops edit <amount|buy|sell> <value>',
  ].includes(value.trim())) return true;
  const parts = commandParts(command).map((part) => part.toLowerCase());
  const root = parts[0] ?? '';
  const sub = parts[1] ?? '';
  if (!value.startsWith('/')) {
    return false;
  }
  if (value.startsWith('/1mblib') || value.startsWith('/1mbcmi') || value.startsWith('/_')) {
    return false;
  }
  if ([
    'admin',
    'debug',
    'reload',
    'config',
    'inspect',
    'permissions',
    'placeholders',
    'hooks',
    'setgoal',
    'create',
    'clone',
    'delete',
    'capture',
    'enable',
    'disable',
    'start',
    'stop',
    'command',
    'test',
    'migrate',
    'import',
    'export',
    'award',
    'grant',
    'give',
    'revoke',
  ].includes(sub)) {
    return false;
  }
  if (root === '/trade' && sub && ![
    '/trade info', '/trade help', '/trade open', '/trade <player>', '/trade accept',
    '/trade deny', '/trade block <player>', '/trade toggle',
  ].includes(value)) {
    return false;
  }
  // Legacy direct Exchange administration and PvP changes for other players
  // do not have an "admin" prefix. Filter their examples as well as syntax.
  if (root === '/exchange' && !['/exchange', '/exchange help', '/exchange info'].includes(value)) {
    return false;
  }
  if (root === '/pvp' && (parts.length > 2 || !['', 'help', 'info', 'status', 'on', 'off', 'toggle'].includes(sub))) {
    return false;
  }
  if (root === '/emotes' && ['aliases', 'disabled', 'set'].includes(sub)) {
    return false;
  }
  if (root === '/menu' && sub === 'open') {
    return false;
  }
  return ![
    ' admin',
    ' debug',
    ' reload',
    ' config',
    ' inspect',
    ' permissions',
    ' placeholders',
    ' hooks',
    ' setgoal',
    ' migrate',
    ' import',
    ' export',
    ' <command>',
    ' <path>',
    ' <value>',
    '--',
  ].some((blocked) => value.includes(blocked));
}

function commandParts(command) {
  return command
    .replace(/\[[^\]]+]/g, '')
    .split(/\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function commandDescription(command, plugin) {
  const purpose = commandPurposes[command.replace(/\s+\[.*\]$/, '')];
  if (purpose) return purpose;
  const parts = commandParts(command);
  if (parts[0] === '/passport' && parts.length > 2) {
    if (parts[1] === 'info') return 'Check the requirements and your progress for a specific stamp.';
    if (parts[1] === 'missing') return 'Find stamps you still need in a category.';
    if (parts[1] === 'known') return 'List stamps you have already discovered in this category.';
    if (parts[1] === 'view') return 'Browse the stamp list for one category.';
  }
  const sub = parts[1]?.toLowerCase() ?? '';
  const pluginName = plugin.name;
  if (!sub) {
    return `Opens or shows the main ${pluginName} player view.`;
  }
  if (sub === 'info') {
    return `Shows a friendly explanation of what ${pluginName} does.`;
  }
  if (sub === 'help') {
    return `Shows the ${pluginName} commands available to you.`;
  }
  if (sub === 'status') {
    return `Shows your current ${pluginName} status.`;
  }
  if (sub === 'top') {
    return `Shows the ${pluginName} leaderboard or top list.`;
  }
  if (sub === 'goals') {
    return 'Shows current goals and progress.';
  }
  if (sub === 'cooldown') {
    return `Changes or reviews your ${pluginName} cooldown setting.`;
  }
  if (sub === 'set') {
    return `Sets one of your ${pluginName} preferences.`;
  }
  if (['on', 'off', 'toggle', 'clear'].includes(sub)) {
    return `Changes or clears your ${pluginName} setting.`;
  }
  if (sub === 'bio') {
    return 'Sets your short public nickname bio.';
  }
  if (sub === 'rate') {
    return "Rates another player's nickname when rating is available.";
  }
  if (sub === 'share') {
    return 'Shares your current public design when sharing is enabled.';
  }
  if (sub === 'copycat') {
    return "Copies another player's public style when it is allowed.";
  }
  if (sub === 'realname') {
    return "Shows a player's real Minecraft name when the command is available.";
  }
  if (sub === 'greetings') {
    return 'Changes or sends your celebration greetings.';
  }
  if (sub === 'history') {
    return 'Shows recent choices you can restore.';
  }
  if (sub === 'favorite' || sub === 'favourite') {
    return 'Saves or restores one of your favorite choices.';
  }
  if (sub === 'legacy') {
    return 'Shows or restores your captured legacy nickname when available.';
  }
  if (sub === 'tools') {
    return 'Opens helper tools for this feature.';
  }
  if (sub === 'gui') {
    return `Opens the ${pluginName} menu.`;
  }
  if (sub === 'list') {
    return `Lists available ${pluginName} entries.`;
  }
  if (sub === 'open') {
    return `Opens a specific ${pluginName} menu or entry.`;
  }
  if (sub === 'preview') {
    return `Previews a ${pluginName} choice before applying it.`;
  }
  if (sub === 'claim') {
    return `Claims an available ${pluginName} reward.`;
  }
  if (sub === 'unset') {
    return `Removes or turns off your ${pluginName} setup.`;
  }
  if (sub === 'mail') {
    return `Sends or reviews a ${pluginName} mail message when available.`;
  }
  if (sub === 'guestbook') {
    return 'Views or adds a friendly guestbook message.';
  }
  if (sub === 'presets') {
    return 'Changes your particle or sound preset.';
  }
  if (sub === 'visibility') {
    return 'Changes whether this information is private or public.';
  }
  if (sub === 'effects') {
    return 'Turns cosmetic effects on or off.';
  }
  if (sub === 'link') {
    return 'Shows how to link Discord when the feature uses Discord rewards.';
  }
  if (sub === 'optout') {
    return 'Toggles optional reminders for your account.';
  }
  if (sub === 'celebrations') {
    return 'Toggles whether your major milestones can be announced publicly.';
  }
  if (['rewards', 'milestones', 'history', 'pulse'].includes(sub)) {
    return `Shows your ${pluginName} ${sub} view.`;
  }
  if (['view', 'edit', 'done', 'complete', 'undo', 'reopen', 'remove', 'reset', 'search'].includes(sub)) {
    return `Manages one of your ${pluginName} entries.`;
  }
  if (sub.startsWith('<')) {
    return `Uses ${pluginName} with the value you provide.`;
  }
  return `Runs the ${pluginName} ${sub} action.`;
}

function splitMarkdownTableRow(line) {
  const cells = [];
  let current = '';
  let escaped = false;
  for (const char of line.trim()) {
    if (char === '\\' && !escaped) {
      escaped = true;
      current += char;
      continue;
    }
    if (char === '|' && !escaped) {
      cells.push(current.trim());
      current = '';
      continue;
    }
    current += char;
    escaped = false;
  }
  cells.push(current.trim());
  return cells.filter((cell, index) => !(index === 0 && cell === '')).filter((cell, index, values) => !(index === values.length - 1 && cell === ''));
}

function cleanMarkdownCell(value) {
  return value
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)]\(([^)]+)\)/g, '$1')
    .replace(/\\\|/g, '|')
    .replace(/\s+/g, ' ')
    .trim();
}

function commandRowsFromMarkdownTables(section) {
  const rows = [];
  let headers;
  for (const line of section.split('\n')) {
    if (!line.trim().startsWith('|')) {
      headers = undefined;
      continue;
    }
    const cells = splitMarkdownTableRow(line).map(cleanMarkdownCell);
    if (!headers) {
      headers = cells.map(normalizeHeading);
      continue;
    }
    // Help without its optional topic is the public, copyable command.
    const command = cells[headers.indexOf('command')]?.replace(/^(\/\S+ help) \[command\]$/i, '$1');
    if (!command?.startsWith('/') || command.toLowerCase().includes('command')) continue;
    const who = headers.findIndex(header => ['who', 'who it helps', 'audience'].includes(header));
    if (who >= 0 && !/^(?:player(?:\/console)?|anyone|everyone)$/i.test(cells[who])) continue;
    const purpose = headers.findIndex(header => /^(?:what |behavior |description|explanation|purpose|use$)/.test(header));
    const alternatives = command.split(/\s+or\s+(?=\/)/i);
    for (const option of alternatives) {
      rows.push({
        command: option,
        explanation: cells[purpose] ?? cells[headers.indexOf('notes')] ?? '',
        example: alternatives.length === 1 ? cells[headers.indexOf('example')] ?? '' : '',
      });
    }
  }
  return rows;
}

function commandExample(command, commandData) {
  // A trailing optional group can itself include an optional page number.
  const required = command.replace(/\s+\[.*\]$/, '');
  const example = commandData.tableExamples.get(command) ?? reviewedExamples.get(required) ?? required
    .replace(/<on\|off(?:\|send)?>/gi, 'on')
    .replace(/<true\|false>/gi, 'true')
    .replace(/<preset\|off\|status>/gi, 'status')
    .replace(/<lighter\|darker\|warmer\|cooler\|redder\|greener\|bluer\|pastel\|softer\|bolder\|random>/gi, 'pastel')
    .replace(/<private\|public>/gi, 'private')
    .replace(/<head\|back\|shoulder-left\|shoulder-right\|reset>/gi, 'head')
    .replace(/<world\|warp\|visit\|biome\|block\|item\|consume\|tool\|weapon\|armor\|kill\|mount\|explore(?:\|hand)?>/gi, 'warp')
    .replace(/<archery\|reaction>/gi, 'archery')
    .replace(/<page>/gi, '1')
    .replace(/<slot>/gi, '1');
  return /[<>\[\]|]|\bexample\b/i.test(example) ? null : example;
}

function commandRowsFromLists(section) {
  const rows = [];
  // Imported guides use a dash, a colon or an indented continuation for the description.
  const bullet = /^[-*] `(\/[^\n`]+)`(?: or `(\/[^\n`]+)`)?(?: - |: |\n {2,})(.+)$/gm;
  for (const [, command, alternative, description] of section.matchAll(bullet)) {
    const explanation = cleanMarkdownCell(description).split(/(?<=\.)\s/)[0];
    rows.push({ command, explanation });
    if (alternative) rows.push({ command: alternative, explanation });
  }
  return rows;
}

function extractCommandData(markdown, { includeLists = false } = {}) {
  const commandsSection = extractSection(markdown, ['Player commands', 'Commands']);
  const exampleSection = extractSection(markdown, ['Example Commands', 'Examples', 'Example Flow', 'Useful Examples']);
  const commandBlocks = codeBlocks(commandsSection);
  const exampleBlocks = codeBlocks(exampleSection);
  const tableRows = commandRowsFromMarkdownTables(commandsSection);
  if (includeLists) tableRows.push(...commandRowsFromLists(commandsSection));
  const commands = [];
  const examples = [];
  const aliases = [];
  const descriptions = new Map();
  const tableExamples = new Map();

  for (const block of commandBlocks) {
    const label = normalizeHeading(block.label);
    if (label.includes('alias')) {
      aliases.push(...block.lines);
    } else if (label.includes('example')) {
      examples.push(...block.lines);
    } else if (label.includes('global')) {
      continue;
    } else {
      commands.push(...block.lines);
    }
  }
  for (const block of exampleBlocks) {
    examples.push(...block.lines);
  }
  for (const row of tableRows) {
    commands.push(row.command);
    if (row.explanation) {
      descriptions.set(row.command, row.explanation);
    }
    if (row.example && isLikelyPlayerCommand(row.example)) {
      tableExamples.set(row.command, row.example);
      examples.push(row.example);
    }
  }

  const playerCommands = [...new Set(commands.filter(isLikelyPlayerCommand))];
  const playerExamples = [...new Set(examples.filter(isLikelyPlayerCommand))];
  const playerAliases = [...new Set(aliases.filter(isLikelyPlayerCommand))];
  return { playerCommands, playerExamples, playerAliases, descriptions, tableExamples };
}

function commandTable(commands) {
  const rows = commands
    .map(([command, purpose]) => `    <tr>
      <td><code>${formatCommand(command)}</code></td>
      <td>${escapeHtml(purpose)}</td>
    </tr>`)
    .join('\n');

  return `<table class="command-table">
  <thead>
    <tr>
      <th>Command</th>
      <th>What it is for</th>
    </tr>
  </thead>
  <tbody>
${rows}
  </tbody>
</table>`;
}

function voteTokenUpgradeGuide() {
  const groups = [
    {
      heading: 'Tier 1, Layer 1',
      rows: [
        ['Hero Diamond Elytra', 'Elytra', 'V to X', 'After Unbreaking X', 'Available', 'Protection V to VI'],
        ['Hero Emerald Sword', 'Diamond sword', 'V to X', 'After Unbreaking X', 'Available', 'Sharpness V to VI; Netherite sword'],
        ['Hero Iron Pickaxe', 'Iron pickaxe', 'V to X', 'After Unbreaking X', 'Available', 'Efficiency V to VI; Netherite pickaxe'],
        ['Hero Gold Bow', 'Bow', 'V to X', 'After Unbreaking X', 'Available', 'None'],
        ['Hero Quartz Chestplate', 'Chainmail chestplate', 'V to X', 'After Unbreaking X', 'Available', 'Protection V to VI; Netherite chestplate'],
        ['Hero Netherite Leggings', 'Netherite leggings', 'V to X', 'After Unbreaking X', 'Available', 'Protection VI'],
      ],
    },
    {
      heading: 'Tier 2, Layer 1',
      rows: [
        ['Elite Diamond Resources', 'Light blue shulker box', 'No durability', 'No durability benefit', 'Available', 'None'],
        ['Elite Emerald Axe', 'Golden axe', 'Unavailable: already Unbreakable', 'Already Unbreakable', 'Available', 'Sharpness VI; Netherite axe'],
        ['Elite Iron Shovel', 'Iron shovel', 'Unavailable: already Unbreakable', 'Already Unbreakable', 'Available', 'Netherite shovel; Efficiency VI already included'],
        ['Elite Gold Rod', 'Fishing rod', 'V to X', 'After Unbreaking X', 'Available', 'None'],
        ['Elite Quartz Boots', 'Chainmail boots', 'V to X', 'After Unbreaking X', 'Available', 'Protection VI; Netherite boots'],
        ['Elite Netherite Exp', 'Dragon breath', 'Blocked', 'Blocked', 'Blocked', 'No VoteTokens tools'],
      ],
    },
    {
      heading: 'Tier 2, Layer 2',
      rows: [
        ['Elite Conduit Box', 'Light blue shulker box', 'No durability', 'No durability benefit', 'Available', 'None'],
        ['Elite Emerald Spear', 'Trident', 'V to X', 'After Unbreaking X', 'Available', 'None'],
        ['Elite Iron Pickaxe', 'Diamond pickaxe', 'Unavailable: already Unbreakable', 'Already Unbreakable', 'Available', 'Efficiency V to VI; Netherite pickaxe'],
        ['Elite Gold Shears', 'Shears', 'V to X', 'After Unbreaking X', 'Available', 'Efficiency VI'],
        ['Elite Quartz Helmet', 'Turtle helmet', 'V to X', 'After Unbreaking X', 'Available', 'Protection IV to VI'],
        ['Elite Netherite Hoe', 'Netherite hoe', 'V to X', 'After Unbreaking X', 'Available', 'Efficiency VI already included'],
      ],
    },
    {
      heading: 'Tier 3, Layer 1',
      rows: [
        ['Ancient Diamond Shield', 'Shield', 'IV to X', 'After Unbreaking X', 'Available', 'Nine shield presets'],
      ],
    },
  ];

  const tables = groups.map((group) => {
    const rows = group.rows.map(([item, baseItem, unbreaking, unbreakable, soulbind, other]) => `    <tr>
      <td data-label="Vote item"><strong>${escapeHtml(item)}</strong></td>
      <td data-label="Base item">${escapeHtml(baseItem)}</td>
      <td data-label="Unbreaking X">${escapeHtml(unbreaking)}</td>
      <td data-label="Make Unbreakable">${escapeHtml(unbreakable)}</td>
      <td data-label="Soulbind">${escapeHtml(soulbind)}</td>
      <td data-label="Other options">${escapeHtml(other)}</td>
    </tr>`).join('\n');

    return `### ${group.heading}

<table class="vote-upgrade-table">
  <thead>
    <tr>
      <th>Vote item</th>
      <th>Base item</th>
      <th>Unbreaking X</th>
      <th>Make Unbreakable</th>
      <th>Soulbind</th>
      <th>Other item-specific options</th>
    </tr>
  </thead>
  <tbody>
${rows}
  </tbody>
</table>`;
  }).join('\n\n');

  return `## Vote Item Upgrade Guide

Use this chart before spending extra vote tokens. **After Unbreaking X** means Make Unbreakable stays locked until the item's real enchant reaches level 10. Reaching Unbreaking X and applying Unbreakable are two separately paid actions. **Unavailable: already Unbreakable** means both durability choices are disabled for that item. An option not shown for an item is not supported.

Every equipment reward already has Mending I or Mending II, so none of the currently enabled rewards need the Mending I tool. **Sync Enchant Lore** is a free repair for the 16 enchanted equipment rewards: it makes matching vanilla-enchant lore agree with the real enchant levels and leaves custom augment lore alone.

${tables}

The nine shield designs are **Cerulean Crest**, **Vote Star**, **Emerald Grove**, **Nether Sigil**, **Ocean Tide**, **Royal Bloom**, **Dragon Relic**, **Trial Gale**, and **Ancient Omen**. The other Tier 3 reward slots are not enabled yet.

Shulker boxes can be soulbound, but they have no durability for Unbreaking or Unbreakable to protect. The Dragon Breath EXP reward is deliberately blocked from every VoteTokens tool.

For equipment below level 10, **Unbreaking X** is step 1 and **Make Unbreakable** is step 2. Each step charges the tool cost shown in the VoteTokens GUI. With the current default of 64 of each captured extra-token type per action, the full path costs 128 of each type. Existing items that already have the real Unbreakable flag keep it without a retroactive charge; both durability choices remain unavailable for those items.`;
}

// A guide can cover more than one command root. Do not attach e.g. the Door
// Hunt aliases to the shared /hunt command or Carnival aliases to Gatherings.
const aliasesByRoot = new Map([
  ['/market', ['/ah']],
  ['/bookexport', ['/bexport']],
  ['/gathering', ['/gatherings', '/partyspot', '/chillparty']],
  ['/carnival', ['/funfair']],
  ['/doors', PLAYER_GUIDE_OVERRIDES.doors.aliases],
]);

function commandRows(plugin, commandData) {
  const roots = new Set(commandData.playerCommands.map(command => command.split(' ')[0]));
  return commandData.playerCommands.map(command => {
    const description = commandData.descriptions.get(command) || commandDescription(command, plugin);
    const root = command.split(' ')[0];
    return {
      command,
      description: commandData.curatedDescriptions?.has(command) ? description : friendlyText(description),
      example: commandExample(command, commandData),
      aliases: aliasesByRoot.get(root) ?? (roots.size === 1 ? commandData.playerAliases : []),
    };
  });
}

function addPlayerCommands(rows, feature, guide, category) {
  const related = relatedGuides(guide).map(({ href }) => href);
  for (const row of rows) {
    commandIndexRows.push({ ...row, feature, guide, category, audience: 'player', relatedGuides: related });
  }
}

function commandCells(row) {
  return `<td><code>${formatCommand(row.command)}</code></td>
      <td>${formatCommandDescription(row.description)}</td>
      <td>${row.example ? `<code>${formatCommand(row.example)}</code>` : 'See guide'}</td>`;
}

function commandIndexTable(rows) {
  const htmlRows = rows
    .map((row) => `    <tr data-category="${escapeHtml(row.category)}" data-aliases="${escapeHtml(row.aliases.join(' '))}">
      <td><a href="${escapeHtml(row.guide.replace('/player-guides/', '../'))}">${escapeHtml(row.feature)}</a></td>
      ${commandCells(row)}
    </tr>`)
    .join('\n');

  return `<table class="command-table command-index-table">
  <thead>
    <tr>
      <th>Feature</th>
      <th>Command</th>
      <th>What it does</th>
      <th>Example</th>
    </tr>
  </thead>
  <tbody>
${htmlRows}
  </tbody>
</table>`;
}

function commandPreview(details, guideHref) {
  const commands = details?.playerCommands ?? [];
  if (!commands.length) {
    return 'No general player command.';
  }
  const preview = commands.slice(0, 4).map((command) => `<code>${formatCommand(command)}</code>`).join(', ');
  const hidden = commands.length - 4;
  if (hidden <= 0) {
    return preview;
  }
  return `${preview}, <a href="${guideHref}">+${hidden} more</a>`;
}

function summaryText(plugin) {
  const override = PLAYER_GUIDE_OVERRIDES[slugFromFile(plugin.file)];
  if (override?.summary) {
    return override.summary;
  }
  const summary = friendlyText(plugin.purpose);
  if (isPlayerFacingText(summary)) {
    return summary;
  }
  return `Player guide for ${plugin.name}, with commands, examples, and basic usage notes.`;
}

function pluginTable(plugins, pluginDetails, guidePathPrefix = './plugins/') {
  const rows = plugins
    .map((plugin) => {
      const slug = slugFromFile(plugin.file);
      const details = pluginDetails.get(slug);
      const guideHref = `${guidePathPrefix}${slug}/`;
      return `    <tr>
      <td><a href="${guideHref}">${escapeHtml(plugin.name)}</a></td>
      <td>${escapeHtml(plugin.category)}</td>
      <td>${escapeHtml(summaryText(plugin))}</td>
      <td>${commandPreview(details, guideHref)}</td>
    </tr>`;
    })
    .join('\n');

  return `<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Category</th>
      <th>Summary</th>
      <th>Commands</th>
    </tr>
  </thead>
  <tbody>
${rows}
  </tbody>
</table>`;
}

function pluginCommandTable(commands) {
  const rows = commands
    .map(row => `    <tr>
      ${commandCells(row)}
    </tr>`)
    .join('\n');

  return `<table class="command-table plugin-command-table">
  <thead>
    <tr>
      <th>Command</th>
      <th>What it does</th>
      <th>Example</th>
    </tr>
  </thead>
  <tbody>
${rows}
  </tbody>
</table>`;
}

function examplesList(examples, hasCommands) {
  if (!examples.length) {
    return hasCommands
      ? '- No separate examples are listed yet. Use the command examples above as a starting point.'
      : '- See the public reference below for details about this feature.';
  }
  return examples.map((example) => `- \`${example}\``).join('\n');
}

function stripDocumentPreamble(markdown) {
  let body = markdown.replace(/^---\s*\n[\s\S]*?\n---\s*\n/, '').trim();
  body = body.replace(/^#\s+.+?\s*\n+/, '').trim();
  return body;
}

function additionalSummary(entry, markdown) {
  if (entry.manifest.summary) {
    return clampText(cleanMarkdownCell(String(entry.manifest.summary)), 220);
  }
  const body = stripDocumentPreamble(markdown);
  return clampText(firstParagraph(body) || `Player guide for ${entry.manifest.name}.`, 220);
}

function additionalEntryTable(entries, pathPrefix) {
  if (!entries.length) {
    return 'No guides have been published in this section yet.';
  }
  const rows = entries.map((entry) => {
    const details = entry.commandData;
    const href = `${pathPrefix}${entry.manifest.id}/`;
    return `    <tr>
      <td><a href="${href}">${escapeHtml(entry.manifest.name)}</a></td>
      <td>${escapeHtml(entry.summary)}</td>
      <td>${commandPreview(details, href)}</td>
    </tr>`;
  }).join('\n');
  return `<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Summary</th>
      <th>Commands</th>
    </tr>
  </thead>
  <tbody>
${rows}
  </tbody>
</table>`;
}

function additionalTechnicalLinks(entry) {
  if (entry.kind === 'imported') {
    const root = `${publicRepoBlob}/project-docs/${entry.manifest.id}`;
    const links = [];
    if (entry.staffGuideFile) {
      links.push(`- [Staff and technical reference](/staff-reference/custom-server-plugins/${entry.manifest.id}/)`);
    }
    if (entry.catalogueJsonFile) {
      links.push(`- [Searchable price catalogue](./price-catalogue/)`);
    }
    const technicalDocument = entry.staffDocumentFiles.find((document) => document.slug === 'technical-overview');
    links.push(technicalDocument
      ? `- [Technical overview](/staff-reference/custom-server-plugins/${entry.manifest.id}/technical-overview/)`
      : `- [Technical overview](${root}/README.md)`);
    links.push(`- [Technical documentation folder](${publicRepoTree}/project-docs/${entry.manifest.id}/docs/)`);
    return links.join('\n');
  }
  const links = [];
  if (entry.staffGuideFile) {
    links.push(`- [Staff and technical reference](/staff-reference/other-server-features/${entry.manifest.id}/)`);
  }
  links.push(`- [1MoreBlock feature notes](${publicRepoTree}/catalog/other-server-features/${entry.manifest.id}/)`);
  if (entry.manifest.official_wiki) {
    links.push(`- [Official plugin documentation](${entry.manifest.official_wiki})`);
  }
  return links.join('\n');
}

async function generateAdditionalGuides(entries) {
  const categories = ['custom-server-plugin', 'other-server-feature'];
  const grouped = new Map(categories.map((category) => [category, []]));
  const staffOutputRoots = new Map([
    ['custom-server-plugin', path.join(contentRoot, 'staff-reference', 'custom-server-plugins')],
    ['other-server-feature', path.join(contentRoot, 'staff-reference', 'other-server-features')],
  ]);
  for (const staffOutputRoot of staffOutputRoots.values()) {
    await rm(staffOutputRoot, { recursive: true, force: true });
    await mkdir(staffOutputRoot, { recursive: true });
  }
  for (const entry of entries) {
    grouped.get(entry.manifest.category)?.push(entry);
  }

  for (const category of categories) {
    const definition = CATEGORY_DEFINITIONS[category];
    const outputRoot = path.join(contentRoot, 'player-guides', definition.playerDirectory);
    await rm(outputRoot, { recursive: true, force: true });
    await mkdir(outputRoot, { recursive: true });

    const categoryEntries = grouped.get(category);
    for (const entry of categoryEntries) {
      const source = await readFile(entry.playerGuideFile, 'utf8');
      const guide = stripDocumentPreamble(source);
      const body = entry.kind === 'imported'
        ? rewriteRelativeDocLinks(guide, entry.manifest.player_guide, (resolved, anchor) => {
            const file = assertPathRelativeToDocs(resolved, `${entry.manifest.id} player guide link`);
            return `${publicRepoBlob}/project-docs/${entry.manifest.id}/${file}${anchor}`;
          })
        : guide;
      const plugin = { name: entry.manifest.name, category: 'Player Fun', file: `${entry.manifest.id}.md` };
      const commandData = extractCommandData(source, { includeLists: entry.kind === 'imported' });
      if (entry.manifest.main_command && isLikelyPlayerCommand(entry.manifest.main_command)
          && !commandData.playerCommands.includes(entry.manifest.main_command)) {
        commandData.playerCommands.unshift(entry.manifest.main_command);
      }
      const reviewed = additionalPlayerCommands.get(entry.manifest.id);
      if (reviewed) {
        commandData.playerCommands = commandData.playerCommands.filter(command => reviewed.includes(command));
      }
      entry.commandData = commandData;
      entry.summary = additionalSummary(entry, source);

      const sourceLink = (file) => entry.kind === 'catalog'
        ? '\neditUrl: ' + JSON.stringify('https://github.com/mrfdev/1MB-Plugins-Docs/edit/main/'
          + path.relative(repoRoot, file).split(path.sep).map(encodeURIComponent).join('/'))
        : '';
      const projectOutput = path.join(outputRoot, entry.manifest.id);
      await mkdir(projectOutput, { recursive: true });
      await writeFile(path.join(projectOutput, 'index.md'), `---
title: ${JSON.stringify(`${entry.manifest.name} Guide`)}
description: ${JSON.stringify(entry.summary)}${sourceLink(entry.playerGuideFile)}
---

${body || `${entry.manifest.name} documentation is being prepared.`}

## Reference Links

${additionalTechnicalLinks(entry)}
`);

      const hasCatalogueAssets = (entry.catalogueJsonFile && entry.catalogueCsvFile)
        || (entry.marketplaceSnapshotJsonFile && entry.marketplaceSnapshotCsvFile);
      const assetOutput = path.join(repoRoot, 'public', 'catalogues', entry.manifest.id);
      if (hasCatalogueAssets) {
        await rm(assetOutput, { recursive: true, force: true });
        await mkdir(assetOutput, { recursive: true });
      }

      if (entry.catalogueJsonFile && entry.catalogueCsvFile) {
        await cp(entry.catalogueJsonFile, path.join(assetOutput, 'price-catalogue.json'));
        await cp(entry.catalogueCsvFile, path.join(assetOutput, 'price-catalogue.csv'));
        const catalogueOutput = path.join(projectOutput, 'price-catalogue');
        await mkdir(catalogueOutput, { recursive: true });
        await writeFile(path.join(catalogueOutput, 'index.mdx'), `---
title: ${JSON.stringify(`${entry.manifest.name} Price Catalogue`)}
description: ${JSON.stringify('Search configured buy prices, CMI Worth values, differences, and shop locations.')}
---

import PriceCatalogue from '../../../../../../components/PriceCatalogue.astro';

This public snapshot compares exact base CMI Worth values with the configured static buy listings. It does not include player/rank modifiers, future rate changes, or purchases made after the generation timestamp.

<PriceCatalogue
  dataUrl=${JSON.stringify(`/catalogues/${entry.manifest.id}/price-catalogue.json`)}
  csvUrl=${JSON.stringify(`/catalogues/${entry.manifest.id}/price-catalogue.csv`)}
/>
`);
      }

      if (entry.marketplaceSnapshotJsonFile && entry.marketplaceSnapshotCsvFile) {
        await cp(
          entry.marketplaceSnapshotJsonFile,
          path.join(assetOutput, 'marketplace-snapshot.json'),
        );
        await cp(
          entry.marketplaceSnapshotCsvFile,
          path.join(assetOutput, 'marketplace-snapshot.csv'),
        );
        const marketplaceOutput = path.join(projectOutput, 'marketplace-snapshot');
        await mkdir(marketplaceOutput, { recursive: true });
        await writeFile(path.join(marketplaceOutput, 'index.mdx'), `---
title: ${JSON.stringify(`${entry.manifest.name} Marketplace Snapshot`)}
description: ${JSON.stringify('Search a reviewed, dated snapshot of player shops by item or owner.')}
---

import ShopChestMarketplaceSnapshot from '../../../../../../components/ShopChestMarketplaceSnapshot.astro';

This is a reviewed documentation snapshot of shops found at <code>/warp shops</code>, not a live stock promise. The capture time and warning below are part of the published export. Use <code>/shops search &lt;item&gt;</code> in game for a fresher check.

<ShopChestMarketplaceSnapshot
  dataUrl=${JSON.stringify(`/catalogues/${entry.manifest.id}/marketplace-snapshot.json`)}
  csvUrl=${JSON.stringify(`/catalogues/${entry.manifest.id}/marketplace-snapshot.csv`)}
/>
`);
      }

      if (entry.staffGuideFile) {
        const staffBodyFor = (text, source) => {
          const body = stripDocumentPreamble(text);
          if (entry.kind !== 'imported') return body;
          const { id, player_guide, staff_guide, staff_documents } = entry.manifest;
          const base = `/staff-reference/${definition.playerDirectory}/${id}/`;
          return rewriteRelativeDocLinks(body, source, (resolved, anchor) => {
            if (resolved === staff_guide) return base + anchor;
            if (resolved === player_guide) return `/player-guides/${definition.playerDirectory}/${id}/${anchor}`;
            const child = Object.entries(staff_documents ?? {}).find(([, file]) => file === resolved);
            if (child) return `${base}${child[0]}/${anchor}`;
            const file = assertPathRelativeToDocs(resolved, `${id} staff guide link`);
            return `${publicRepoBlob}/project-docs/${id}/${file}${anchor}`;
          });
        };
        const staffSource = await readFile(entry.staffGuideFile, 'utf8');
        const staffBody = staffBodyFor(staffSource, entry.manifest.staff_guide);
        const staffProjectOutput = path.join(staffOutputRoots.get(entry.manifest.category), entry.manifest.id);
        await mkdir(staffProjectOutput, { recursive: true });
        await writeFile(path.join(staffProjectOutput, 'index.md'), `---
title: ${JSON.stringify(`${entry.manifest.name} Staff Reference`)}
description: ${JSON.stringify(`Public-safe commands, permissions, configuration, integrations, and troubleshooting notes for ${entry.manifest.name}.`)}${sourceLink(entry.staffGuideFile)}
---

${staffBody || `${entry.manifest.name} technical documentation is being prepared.`}

## Reference Links

- [Player guide](/player-guides/${definition.playerDirectory}/${entry.manifest.id}/)
${entry.kind === 'imported'
    ? `${entry.staffDocumentFiles.some((document) => document.slug === 'technical-overview')
        ? `- [Technical overview](/staff-reference/custom-server-plugins/${entry.manifest.id}/technical-overview/)`
        : `- [Technical overview](${publicRepoBlob}/project-docs/${entry.manifest.id}/README.md)`}\n- [Public source documentation](${publicRepoTree}/project-docs/${entry.manifest.id}/docs/)`
    : `- [Curated source notes](${publicRepoTree}/catalog/other-server-features/${entry.manifest.id}/)\n${entry.manifest.official_wiki ? `- [Official plugin documentation](${entry.manifest.official_wiki})` : ''}`}
`);

        for (const document of entry.staffDocumentFiles) {
          const documentSource = await readFile(document.file, 'utf8');
          const documentBody = staffBodyFor(documentSource, entry.manifest.staff_documents[document.slug]);
          const heading = documentSource.match(/^#\s+(.+?)\s*$/m)?.[1] ?? `${entry.manifest.name} ${document.slug}`;
          await writeFile(path.join(staffProjectOutput, `${document.slug}.md`), `---
title: ${JSON.stringify(heading)}
description: ${JSON.stringify(`Public-safe ${heading.toLowerCase()} for ${entry.manifest.name}.`)}
---

${documentBody || `${heading} documentation is being prepared.`}

## Reference Links

- [Staff overview](/staff-reference/custom-server-plugins/${entry.manifest.id}/)
- [Player guide](/player-guides/${definition.playerDirectory}/${entry.manifest.id}/)
`);
        }
      }

      addPlayerCommands(commandRows(plugin, commandData), plugin.name,
        `/player-guides/${definition.playerDirectory}/${entry.manifest.id}/`, definition.label);
    }

    await writeFile(path.join(outputRoot, 'index.md'), `---
title: ${JSON.stringify(definition.label)}
description: ${JSON.stringify(`Player guides for ${definition.label.toLowerCase()} available on 1MoreBlock.`)}
---

${category === 'custom-server-plugin'
    ? 'These are standalone plugins built specifically for 1MoreBlock outside the shared 1MB Library Feature Plugin suite.'
    : 'These guides explain third-party server features as they are configured and used on 1MoreBlock, with links to official documentation where available.'}

${additionalEntryTable(categoryEntries, './')}
`);
  }

  return grouped;
}

function additionalStaffLists(entries) {
  if (!entries.length) {
    return 'No projects have been published in this section yet.';
  }
  return entries.map((entry) => {
    const base = entry.kind === 'imported'
      ? entry.staffGuideFile
        ? `/staff-reference/custom-server-plugins/${entry.manifest.id}/`
        : `${publicRepoBlob}/project-docs/${entry.manifest.id}/README.md`
      : entry.staffGuideFile
        ? `/staff-reference/other-server-features/${entry.manifest.id}/`
        : `${publicRepoTree}/catalog/other-server-features/${entry.manifest.id}`;
    const extra = entry.manifest.official_wiki ? `; [official documentation](${entry.manifest.official_wiki})` : '';
    return `- [${entry.manifest.name}](${base}) - ${entry.summary}${extra}`;
  }).join('\n');
}

function groupedLists(plugins) {
  const groups = Map.groupBy(plugins, (plugin) => plugin.category);
  return Array.from(groups.entries())
    .map(([category, values]) => {
      const rows = values
        .map((plugin) => {
          const slug = slugFromFile(plugin.file);
          const hasStaffPage = Boolean(PLAYER_GUIDE_OVERRIDES[slug]?.staffDocument);
          const url = hasStaffPage
            ? `/staff-reference/plugins/${slug}/`
            : `${publicRepoBlob}/project-docs/cmi-api/docs/plugins/${plugin.file}`;
          const purpose = hasStaffPage ? rewriteLibraryLinks(plugin.purpose, 'plugins/README.md') : plugin.purpose;
          return `- [${plugin.name}](${url}) - ${purpose}`;
        })
        .join('\n');
      return `## ${category}\n\n${rows}`;
    })
    .join('\n\n');
}

const sharedGuideRoutes = {
  'plugins/forage-camps.md': '/player-guides/plugins/forage/',
  'plugins/forage.md': '/player-guides/plugins/forage/',
  'plugins/forage-community.md': '/player-guides/plugins/forage-community/',
  'plugins/forage-herbarium.md': '/player-guides/plugins/forage-herbarium/',
  'player-navigation.md': '/player-guides/next-and-guidance/',
  'player-guidance.md': '/player-guides/next-and-guidance/#choose-your-hints',
  'next-steps.md': '/player-guides/next-and-guidance/#find-your-next-step',
  'focus-goals.md': '/player-guides/next-and-guidance/#pin-one-goal',
  'first-success-checklists.md': '/player-guides/next-and-guidance/#learn-an-activity',
  'focused-welcome.md': '/player-guides/next-and-guidance/#welcome-back',
  'progression-previews.md': '/player-guides/next-and-guidance/#see-what-your-progress-unlocks',
  'streak-guidance.md': '/player-guides/next-and-guidance/#see-what-your-progress-unlocks',
  'community-contribution.md': '/player-guides/next-and-guidance/#see-what-your-progress-unlocks',
};

function rewriteRelativeDocLinks(markdown, sourceFile, targetFor) {
  return markdown.replace(/(\[[^\]]+\]\()([^\s)]+)\)( {2,}(?=\r?\n))?/g, (match, before, href, hardBreak) => {
    if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(href)) return match;
    const [file, fragment] = href.split('#', 2);
    if (!file.endsWith('.md')) return match;
    const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(sourceFile), file));
    const anchor = fragment ? `#${fragment}` : '';
    // Preserve Markdown hard breaks without trailing whitespace on rewritten links.
    return `${before}${targetFor(resolved, anchor)})${hardBreak ? '\\' : ''}`;
  });
}

function rewriteLibraryLinks(markdown, sourceFile) {
  return rewriteRelativeDocLinks(markdown, sourceFile, (resolved, anchor) => {
    const plugin = guidePlugins.find((entry) => `plugins/${entry.file}` === resolved);
    const staffGuide = Object.entries(PLAYER_GUIDE_OVERRIDES).find(
      ([, override]) => override.staffDocument && `plugins/${override.staffDocument}` === resolved,
    );
    const playerGuide = Object.entries(PLAYER_GUIDE_OVERRIDES).find(
      ([, override]) => override.playerDocument && `plugins/${override.playerDocument}` === resolved,
    );
    return staffGuide
      ? `/staff-reference/plugins/${staffGuide[0]}/${anchor}`
      : sharedGuideRoutes[resolved] && (!anchor || resolved.startsWith('plugins/forage'))
      ? `${sharedGuideRoutes[resolved]}${anchor}`
      : playerGuide
        ? `/player-guides/plugins/${playerGuide[0]}/${anchor}`
      : plugin && !anchor
        ? `/player-guides/plugins/${slugFromFile(plugin.file)}/`
        : `${publicRepoBlob}/project-docs/cmi-api/docs/${resolved}${anchor}`;
  });
}

const pluginMarkdown = await readFile(pluginReadme, 'utf8');
const plugins = parsePlugins(pluginMarkdown);
const guidePlugins = plugins.filter((plugin) => !plugin.file.endsWith('-roadmap.md'));
const playerPlugins = guidePlugins.filter((plugin) => plugin.category === 'Player Fun');
const pluginDetails = new Map();
const commandIndexRows = [];
const libraryCategory = CATEGORY_DEFINITIONS['one-more-block-feature'].label;
addPlayerCommands(
  PLAYER_COMMANDS.filter(([command]) => /^\/(?:next|guidance)\b/.test(command))
    .map(([command, description]) => ({ command, description, example: command, aliases: [] })),
  'Next and Guidance', tasks.next.href, libraryCategory,
);

await mkdir(contentRoot, { recursive: true });
await mkdir(path.join(contentRoot, 'player-guides'), { recursive: true });
await mkdir(path.join(contentRoot, 'staff-reference'), { recursive: true });
await rm(pluginGuideRoot, { recursive: true, force: true });
await mkdir(pluginGuideRoot, { recursive: true });

const navigationMarkdown = await readFile(path.join(docsRoot, 'player-navigation.md'), 'utf8');
await writeFile(path.join(contentRoot, 'player-guides', 'next-and-guidance.mdx'), `---
title: Your Next Step and Helpful Hints
description: Find activities with /next, choose /guidance settings, and follow goals at your own pace.
---

${rewriteLibraryLinks(navigationMarkdown.replace(/^# .+\n+/, '').trimEnd(), 'player-navigation.md')}
`);

for (const plugin of guidePlugins) {
  const slug = slugFromFile(plugin.file);
  const override = PLAYER_GUIDE_OVERRIDES[slug] ?? {};
  const playerDocument = override.playerDocument ?? plugin.file;
  const markdown = await readFile(path.join(docsRoot, 'plugins', playerDocument), 'utf8');
  const purpose = override.intro ?? introParagraph(markdown, plugin);
  const commandData = extractCommandData(markdown);
  commandData.curatedDescriptions = new Set(Object.keys(override.commandDescriptions ?? {}));
  if (override.commands) {
    commandData.playerCommands = override.commands;
  }
  if (override.aliases) {
    commandData.playerAliases = override.aliases;
  }
  if (override.commandExamples) {
    commandData.playerExamples = override.commandExamples;
  }
  for (const [command, example] of Object.entries(override.commandTableExamples ?? {})) {
    commandData.tableExamples.set(command, example);
  }
  if (override.commandDescriptions) {
    for (const [command, description] of Object.entries(override.commandDescriptions)) {
      commandData.descriptions.set(command, description);
    }
  }
  const rows = commandRows(plugin, commandData);
  // Keep the quick start about the reader, even if a guide illustrates an
  // optional target with a named player in its example column.
  commandData.samples = rows.map(row => row.command.includes(' status [')
    ? row.command.split(' [')[0] : row.example).filter(Boolean);
  const guideBody = override.guide ? escapeHtml(override.guide).replaceAll('\n\n', '\n\n') : guideParagraphs(markdown, plugin, commandData);
  const quickStart = override.quickStart ?? quickStartSteps(plugin, commandData);
  const featureBullets = override.features ?? FEATURE_BULLET_OVERRIDES[slug] ?? featureBulletItems(plugin, markdown, commandData);
  const playerFaq = rewriteLibraryLinks(extractSection(markdown, ['Player FAQ']), `plugins/${playerDocument}`);
  const notes = override.notes ?? goodToKnow(plugin, commandData);
  const examples = override.examples ?? commandData.playerExamples;
  const audience = audienceInfo(plugin);
  const pageDescription = override.description ?? audience.description;
  const pageIntro = override.pageIntro ?? audience.pageIntro;
  const audienceHeading = override.audienceHeading ?? audience.heading;
  pluginDetails.set(slug, commandData);

  const includeInCommandIndex = override.includeInCommandIndex ?? plugin.category === 'Player Fun';
  if (includeInCommandIndex) {
    const indexRows = rows.filter(row => !override.excludeCommandsFromIndex?.includes(row.command));
    addPlayerCommands(indexRows, plugin.name, `/player-guides/plugins/${slug}/`, libraryCategory);
  }

  await writeFile(path.join(pluginGuideRoot, `${slug}.${override.fullSourceGuide ? 'md' : 'mdx'}`), override.fullSourceGuide ? `---
title: ${JSON.stringify(`${plugin.name} Guide`)}
description: ${JSON.stringify(pageDescription)}
---

${rewriteLibraryLinks(stripDocumentPreamble(markdown), `plugins/${playerDocument}`)}
` : `---
title: ${plugin.name} Guide
description: ${pageDescription}
---

${pageIntro}

## What It Does

${escapeHtml(purpose)}

## ${audienceHeading}

${guideBody}

Available features include:

${featureList(featureBullets)}

${override.afterFeatures ? `${override.afterFeatures}\n\n` : ''}## Quick Start

${numberedList(quickStart)}

## Commands

${rows.length ? pluginCommandTable(rows) : audience.noCommands}

${commandData.playerAliases.length ? `## Aliases\n\n${commandData.playerAliases.map((alias) => `- \`${alias}\``).join('\n')}\n\n` : ''}## Examples

${examplesList(examples, commandData.playerCommands.length > 0)}

${playerFaq ? `## Player FAQ\n\n${playerFaq}\n\n` : ''}## Good To Know

${markdownList(notes, Boolean(override.notes))}

## Full Reference

Read the [public ${plugin.name} reference](${publicRepoBlob}/project-docs/cmi-api/docs/plugins/${plugin.file}) on GitHub.
`);

  if (override.staffDocument) {
    const staffMarkdown = await readFile(path.join(docsRoot, 'plugins', override.staffDocument), 'utf8');
    const staffDirectory = path.join(contentRoot, 'staff-reference', 'plugins');
    await mkdir(staffDirectory, { recursive: true });
    await writeFile(path.join(staffDirectory, `${slug}.md`), `---
title: ${JSON.stringify(`${plugin.name} Administration`)}
description: ${JSON.stringify(`Staff guide to ${plugin.name} commands and permissions.`)}
---

${rewriteLibraryLinks(stripDocumentPreamble(staffMarkdown), `plugins/${override.staffDocument}`)}
`);
  }
}

// Remove superseded staff pages when regenerating into an older checkout.
for (const retired of ['forage.md', 'forage-checklist.md', 'pluginversions.md']) {
  await rm(path.join(contentRoot, 'staff-reference', 'plugins', retired), { force: true });
}
for (const [document, title, description] of [
  ['forage-community', 'Forage Community Efforts', 'Seasonal teamwork, contribution rules, world pools and reward claims.'],
  ['forage-herbarium', 'Forage Herbarium', 'All botanical specimens, twelve permanent collections and one-time collection rewards.'],
]) {
  const source = `plugins/${document}.md`;
  const markdown = await readFile(path.join(docsRoot, source), 'utf8');
  await writeFile(path.join(pluginGuideRoot, `${document}.md`), `---
title: ${JSON.stringify(title)}
description: ${JSON.stringify(description)}
---

${rewriteLibraryLinks(stripDocumentPreamble(markdown), source)}
`);
}

const registry = await loadRegistry(repoRoot);
const additionalEntries = await loadAdditionalEntries(repoRoot, registry);
const additionalGroups = await generateAdditionalGuides(additionalEntries);
await writeFile(path.join(repoRoot, 'public', 'commands.json'),
  JSON.stringify({ schemaVersion: 1, commands: commandIndexRows }, null, 2) + '\n');
const customServerPlugins = additionalGroups.get('custom-server-plugin');
const otherServerFeatures = additionalGroups.get('other-server-feature');

await writeFile(path.join(pluginGuideRoot, 'index.mdx'), `---
title: 1MoreBlock Features
description: Friendly public guides for Feature Plugins built around the 1MB Library.
---

These independently deployable Feature Plugins share the 1MB Library. Each page introduces a feature in normal server language, then shows useful commands and examples you can try when you have access.

${pluginTable(guidePlugins, pluginDetails, './')}
`);

await writeFile(path.join(contentRoot, 'index.mdx'), `---
title: 1MoreBlock player guides
description: Join 1MoreBlock, find commands, earn money, protect a build or start an island.
tableOfContents: false
---

import PlayerHome from '../../components/PlayerHome.astro';

<PlayerHome />

## Browse by collection

- [1MoreBlock features](./player-guides/plugins/)
- [Custom server plugins](./player-guides/custom-server-plugins/)
- [Other server features](./player-guides/other-server-features/)
- [Staff reference](./staff-reference/)
`);

await writeFile(path.join(contentRoot, 'player-guides', 'getting-started.mdx'), `---
title: Getting Started
description: How to join 1MoreBlock and find your first in-game steps.
---

## Join 1MoreBlock

Use **Minecraft Java Edition 26.4.1** to play on 1MoreBlock. In **Multiplayer → Add Server**, enter \`1moreblock.com:25565\` as the server address.

If your launcher starts a newer version, [create a separate 26.4.1 installation](https://help.minecraft.net/hc/en-us/articles/360034754852-Changing-game-versions-) for joining 1MoreBlock. Don’t use it to open a single-player world you’ve already played in a newer version.

Playing Bedrock Edition? See [Bedrock Access](/player-guides/other-server-features/bedrock-access/).

These docs are here to explain what server features do in normal player language.

Not every command is available to every player. Some features are rewards, staff tools, event perks, or unlocks. If a command does not work for you, it may be disabled, hidden, or permission-locked for your current group.

## Your next step

Open \`/next\` to find something useful to do, or \`/guidance\` to choose how often hints appear. [Your next step and helpful hints](../next-and-guidance/) explains pinned goals, first-step guides and recent activity improvements.

## What you can learn here

- What a feature does.
- How a feature feels in-game.
- How to get started with a feature.
- Which commands players may see.
- Example commands you can try.
- Which features are cosmetic, event-based, or progression-based.
- Where staff can find deeper technical reference.

## What is not published here

The public docs do not include plugin source code, private jars, databases, server folders, paid plugin files, internal task logs, or private operational notes.
`);

await writeFile(path.join(contentRoot, 'player-guides', 'commands.mdx'), `---
title: Player Commands
description: Find player commands by feature, alias or task and copy examples for Minecraft.
tableOfContents: false
---

import CommandDirectory from '../../../components/CommandDirectory.astro';

Find a command by name, alias or task. Access depends on your rank and world.

<CommandDirectory>
${commandIndexTable(commandIndexRows)}
</CommandDirectory>

<details>
  <summary>Quick start commands</summary>
${commandTable(PLAYER_COMMANDS)}
</details>

## Good to know

- Choose a feature name to open its full guide.
- Replace \`<required>\` arguments with your own values. You can leave out \`[optional]\` arguments.
- [Your next step and helpful hints](../next-and-guidance/) explains goals and rewards.

[Download the player command catalogue (JSON)](/commands.json)
`);

await writeFile(path.join(contentRoot, 'player-guides', 'features.mdx'), `---
title: Player Feature Overview
description: Friendly summary of player-facing 1MoreBlock plugin features.
---

These are the current player-facing guides assembled from registered 1MoreBlock projects and curated server-feature documentation.

## 1MoreBlock Features

These independently deployable Feature Plugins are built around the shared 1MB Library.

${pluginTable(playerPlugins, pluginDetails, '../plugins/')}

## Custom Server Plugins

These standalone plugins are built specifically for 1MoreBlock outside the shared CMI feature-plugin project.

${additionalEntryTable(customServerPlugins, '../custom-server-plugins/')}

## Other Server Features

These are third-party features documented for the way they are used on 1MoreBlock.

${additionalEntryTable(otherServerFeatures, '../other-server-features/')}
`);

await writeFile(path.join(contentRoot, 'staff-reference', 'index.mdx'), `---
title: Staff Reference
description: Public staff reference copied from the private project docs.
---

This area links to public-safe technical documentation imported from each registered source project. Every source owns a separate namespace, so synchronizing one project cannot replace another project's files.

## 1MB Library

- [Project README](${publicRepoBlob}/project-docs/cmi-api/README.md)
- [Documentation index](${publicRepoBlob}/project-docs/cmi-api/docs/README.md)
- [Commands](${publicRepoBlob}/project-docs/cmi-api/docs/commands.md)
- [Permissions](${publicRepoBlob}/project-docs/cmi-api/docs/permissions.md)
- [Placeholders](${publicRepoBlob}/project-docs/cmi-api/docs/placeholders.md)
- [Features](${publicRepoBlob}/project-docs/cmi-api/docs/features.md)
- [Plugin docs folder](${publicRepoTree}/project-docs/cmi-api/docs/plugins)
- [Sync metadata](${publicRepoBlob}/project-docs/cmi-api/SYNCED_FROM.md)

## Custom Server Plugins

${additionalStaffLists(customServerPlugins)}

## Other Server Features

${additionalStaffLists(otherServerFeatures)}

## Update flow

\`npm run docs:sync\` refreshes only the CMI namespace. Use the registered project importer for standalone projects; curated third-party feature notes live under \`catalog/other-server-features/\`. Every update regenerates and validates the complete site before deployment.
`);

await writeFile(path.join(contentRoot, 'staff-reference', 'plugins.mdx'), `---
title: Plugin Reference
description: Staff index for public plugin reference docs.
---

The links below open the raw synced Markdown in GitHub. They are public documentation files only; no source code or builds are published here.

${groupedLists(plugins)}

## Custom Server Plugins

${additionalStaffLists(customServerPlugins)}

## Other Server Features

${additionalStaffLists(otherServerFeatures)}
`);

console.log(`Generated Starlight content for ${guidePlugins.length} CMI guides, ${customServerPlugins.length} custom server plugins, and ${otherServerFeatures.length} other server features.`);
