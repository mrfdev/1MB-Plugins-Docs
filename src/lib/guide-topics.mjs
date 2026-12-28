// Display names belong to the task, so players needn't know the plugin name.
const player = (slug, label) => ({ href: `/player-guides/${slug}/`, label });
const feature = (slug, label) => player('plugins/' + slug, label);
const custom = (slug, label) => player('custom-server-plugins/' + slug, label);
const other = (slug, label) => player('other-server-features/' + slug, label);

export const tasks = {
  join: player('getting-started', 'Join the server'),
  next: player('next-and-guidance', 'Find your next step'),
  commands: player('commands', 'Find a command'),
  earn: other('jobs', 'Earn money'),
  prices: custom('1mb-shopgui-plus/price-catalogue', 'Check item prices'),
  market: custom('shopchest/marketplace-snapshot', 'Browse player shops'),
  protect: other('plotsquared', 'Protect your build'),
  island: other('bentobox', 'Start an island'),
};

const { join, next, commands, earn, prices, market, protect, island } = tasks;
const sell = feature('autosell', 'Sell items automatically');
const lock = other('bolt', 'Lock containers and doors');
const skyblock = other('bskyblock', 'Play SkyBlock');
const topics = [
  [join, other('bedrock-access', 'Join on Bedrock'), other('supported-client-versions', 'Check client versions'), next],
  [next, commands, feature('wiki', 'Ask the Wiki Assistant'), feature('menu', 'Open the main menu'), feature('scheduledtips', 'Manage hints'), feature('todo', 'Track tasks')],
  [prices, sell, market, earn, custom('shopchest', 'Open a shop'), custom('1mb-shopgui-plus', 'Use the server shop'), feature('sellstreaks', 'Build a selling streak'), other('player-shop-gui-plus', 'Trade with players'), other('shop-gui-plus', 'Buy items')],
  [protect, lock, other('worldguard', 'Understand protected regions'), island, feature('chestfinder', 'Find stored items')],
  [island, skyblock, other('aoneblock', 'Play OneBlock'), feature('bentobox', 'Choose a game mode'), other('acidisland', 'Play AcidIsland'), other('caveblock', 'Play CaveBlock'), other('skygrid', 'Play SkyGrid')],
  [skyblock, other('challenges', 'Complete challenges'), other('level', 'Check island level'), other('warps', 'Visit islands'), other('biomes', 'Change island biomes'), other('border', 'Set island borders'), other('limits', 'Check island limits'), other('greenhouses', 'Build a greenhouse')],
  [other('bluemap', 'Explore the world map'), custom('plotmarkers', 'Find plots on the map'), custom('maphide', 'Hide your map location'), feature('visit', 'Visit other players')],
  [feature('forage', 'Find plants'), feature('forage-herbarium', 'Fill your herbarium'), feature('forage-community', 'Forage together'), other('pyrofarming', 'Grow crops')],
  [other('mcmmo', 'Train skills'), custom('mcmmo-more', 'Explore skill rewards'), earn, other('pyrofishingpro', 'Go fishing'), other('pyromining', 'Go mining')],
  [other('voting-plugin', 'Vote for the server'), feature('votetokens', 'Spend vote tokens'), feature('namemc', 'Verify a NameMC like'), feature('refer', 'Refer a friend')],
  [other('discordsrv', 'Connect Discord'), feature('discordchat', 'Earn Discord rewards'), custom('mcmmo-discord-alerts', 'See skill alerts')],
  [feature('afkshrine', 'Check AFK rewards'), feature('journeymap', 'Track playtime'), feature('kitstreaks', 'Keep a kit streak'), feature('passportdiscovery', 'Collect discovery stamps'), other('advanced-achievements', 'Track achievements')],
  [feature('recordingmode', 'Quiet chat while recording'), feature('chunks', 'Adjust view distance'), custom('maphide', 'Hide your map location'), other('cmi', 'Find chat and travel commands')],
  [feature('socialgatherings', 'Host a gathering'), feature('emotemenu', 'Use emotes'), feature('nick', 'Choose a nickname'), feature('appreciation', 'Show appreciation'), feature('birthdaylanterns', 'Celebrate birthdays')],
  [feature('boosters', 'Check active boosters'), other('mcperks', 'Browse perks'), custom('lootbox', 'Open lootboxes'), feature('dropparty', 'Join a drop party')],
  [feature('exchange', 'Exchange items, money and EXP'), other('trade-me', 'Trade directly with a player'), market, prices],
  [feature('pvptoggle', 'Choose your PvP setting'), feature('potions', 'Check potion effects'), other('item-soul-bind', 'Learn about soulbound items'), feature('lavaboots', 'Use lava boots'), feature('antifire', 'Check fire protection')],
  [feature('collect', 'Join a collection event'), feature('coconut', 'Hunt for coconuts'), feature('ghosthunt', 'Hunt for ghosts'), custom('eventfloaties', 'Find event floaties')],
  [feature('doors', 'Go trick-or-treating'), feature('halloweenvirus', 'Play Halloween Virus'), feature('ghosthunt', 'Hunt for ghosts')],
  [feature('advent', 'Open the advent calendar'), custom('xmas-tree', 'Grow a Christmas tree'), feature('fireworks', 'Celebrate with fireworks')],
  [feature('hideandsheep', 'Play Hide and Sheep'), other('try-me', 'Try chat challenges'), feature('socialgatherings', 'Host a gathering')],
  [feature('mobhat', 'Wear a mob hat'), other('procosmetics', 'Choose cosmetics'), other('head-database', 'Browse custom heads')],
  [custom('1mb-xrayhunter', 'About XRayHunter'), custom('coreprotect-antixray', 'About CoreProtect AntiXray'), custom('xrayheuristics', 'About XRayHeuristics'), other('coreprotect', 'Report a problem with a build')],
  [custom('bookexport', 'Export a written book'), lock, other('item-soul-bind', 'Learn about soulbound items')],
  [other('magic-cobblestone-generator', 'Upgrade an island generator'), other('topblock', 'View island rankings'), island, other('level', 'Check island level')],
  [feature('spawners', 'Check spawner rules'), other('mob-farm-manager', 'Understand mob limits'), other('limits', 'Check island limits')],
];

export function relatedGuides(pathname) {
  const related = new Map();
  for (const group of topics) {
    if (!group.some(guide => guide.href === pathname)) continue;
    for (const guide of group) {
      if (guide.href !== pathname) related.set(guide.href, guide);
    }
  }
  return [...related.values()].slice(0, 4);
}
