# Runtime behavior and dependencies

## Java login

The plugin listens at `MONITOR` on
[PlayerConnectionValidateLoginEvent](https://jd.papermc.io/paper/26.4.1/io/papermc/paper/event/connection/PlayerConnectionValidateLoginEvent.html).
Paper may validate a connection more than once. Only an allowed, synchronous
`PlayerConfigurationConnection` is eligible. The listener observes the event
without changing the login decision. It checks the active socket, server socket
parent and actual profile UUID before queueing work on that channel's event loop.
No Bukkit player or world state is accessed from the packet handler.

Paper queues the play encoder transition before validation completes. The
queued one-shot handler attaches before `encoder` after that transition.
PacketEvents decodes a private copy of native Play Login ID 51 for protocol 779.
The encoded result must consume the entire frame and match every byte except
the final false-to-true secure-chat indicator. Existing true flags, cancellation,
a failed decode, mismatched channel or UUID and unknown layouts preserve the
original data. Disconnect, disable and a five-second timeout remove pending work.

## Client validation

In the installed vanilla 26.4.1 client the warning depends on both this
indicator and the client's ability to validate profile keys. A fresh client
with no usable service keys can still show the warning. A previously dismissed
warning can also make a control misleading.

The client uses the same decision to choose the fallback player-message
validator when a sender lacks a valid chat session. With profile keys and the
indicator set, the client can reject unsigned player messages. The server
plugin never rewrites those messages. A network trace showing delivery cannot
prove their presentation in the client. Before deployment, check real signed
Java chat, unsigned senders and bridged chat with the intended chat plugins.
Treat a missing message or validation error as a reason to hold the rollout.

## Optional bridges

Geyser's local transport is excluded. On Java TCP connections the public
Floodgate `isFloodgatePlayer(UUID)` and Geyser `isBedrockPlayer(UUID)` APIs
are queried when their plugins are present, via those plugins' class loaders.
Both must exclude Bedrock. A disabled or unreadable provider leaves the
login unchanged. Lookup exceptions produce a rate-limited warning. No
name-based inference, identity service, permissions plugin or external call
is needed. No bridge is mandatory.

The handler runs on the native side before any Via translation. ViaVersion
and ViaBackwards remain external, with no hook or load-order requirement.
Test the actual installed versions. An upstream proxy hiding transport and
bridge identity is outside the verified boundary.
