# Wiki Assistant

## Purpose

Wiki Assistant is a deterministic Minecraft reference helper. Players can ask
a short question with `/wiki` and receive either:

- a concise answer from the server's reviewed local knowledge pack;
- a small list of possible articles when the question is ambiguous; or
- an honest link-only result when no reviewed answer text is available; or
- a Minecraft Wiki search link when no validated local article is reliable
  enough to present.

It is not an AI chatbot and does not invent an answer to fill a gap. Every link
to a specific article is built from a validated local catalog title. Player
input is never converted into a guessed article URL.
Minecraft Wiki is community-maintained, is not an official Mojang Studios or
Microsoft service, and is not affiliated with or endorsed by 1MoreBlock.

## Player FAQ

### How do I ask a Minecraft question?

Use `/wiki <topic or question>`, for example `/wiki how do I breed frogs`. `/wiki` shows examples and `/wiki recent` shows your recent questions for this session.

### Why did I get choices or a link instead of an answer?

The helper uses reviewed Minecraft references. If several articles fit, select one with `/wiki choose <number>`. A link-only or search result means there is no suitable reviewed short answer; it does not invent one.

### Why must I wait before asking again?

Questions have a cooldown to prevent spam. Choosing an article from an existing result uses a separate shorter cooldown. Follow the wait shown in chat.

### Are my questions sent to an AI chatbot?

No. Wiki Assistant is a local reference helper, not an AI chatbot. Your recent-query list is temporary and clears when you disconnect.

## Player Commands

```text
/wiki
/wiki help
/wiki <question or topic>
/wiki choose <1|2|3>
/wiki recent
```

Examples:

```text
/wiki how do squids spawn
/wiki how do I breed frogs
/wiki ancient city
/wiki crafting recipes
/wiki stone bricks
/wiki beacon
/wiki nether portal
```

`/wiki` shows a short introduction and clickable examples. Exact reviewed
aliases are selected first. When more than one local article is plausible,
Wiki Assistant shows at most three choices and waits for
`/wiki choose <number>` instead of guessing.

If no validated result reaches the configured confidence threshold, Wiki
Assistant says it is unsure and offers a clickable Minecraft Wiki search page
for the normalized topic. The search link does not claim that any particular
article exists.

`/wiki recent` shows only that player's small, short-lived in-memory history.
It is cleared on disconnect, is bounded, expires automatically, and is never
written to the Wiki cache.

## Answer Labels

Every result identifies the article and its edition scope as Java Edition,
Bedrock Edition, both editions, or not yet classified. Version and source
revision context are shown when the reviewed entry provides them.

Important labels include:

- `Link-only`: the article mapping is useful, but no reviewed concise answer
  may be shown yet.
- `Stale cache`: an approved cached answer is still inside its allowed stale
  window.
- `Review expired`: the answer text is hidden until staff reviews it again.
- `Choose A Wiki Article`: the local match is ambiguous and requires a player
  choice.
- `Search Minecraft Wiki`: no local title was reliable enough to present, so
  only the fixed Minecraft Wiki search endpoint is offered.

## Privacy And Network Use

The production default is `local-only`. It reads the curated local knowledge
pack and makes no network requests. `cache-only` may read already approved
cache entries but also makes no network requests.

Original command text, player names, UUIDs, IP addresses, chat context, and
per-player query history are not stored in SQLite or sent upstream. Wiki
content is never sent to an LLM. There are no public operational placeholders.

When the passive wishlist is enabled, only the normalized unresolved topic,
aggregate request count, distinct-player count, timestamps, review status, and
up to three low-confidence titles from the already validated local catalog are
stored in a separate bounded SQLite file. Distinct interest uses a
query-specific HMAC fingerprint. The database therefore contains no player
identity and cannot use one fingerprint to correlate a player across different
topics.

This release does not install a production Minecraft Wiki API provider.
Changing the mode to `approved-api` therefore fails closed to cache/local
behavior even when a policy file is edited.

## Permissions

```text
onembcmi.wiki.use
onembcmi.wiki.bypass-player-cooldown
onembcmi.wiki.admin
onembcmi.wiki.owner
```

`onembcmi.wiki.use` defaults to true. Every other Wiki permission defaults to
false, including for operators. Console can use Wiki administration commands.
The owner node also permits read-only admin diagnostics.
