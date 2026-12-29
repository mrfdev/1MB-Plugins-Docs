# Troubleshooting

## Startup fails

Check the exact Paper build and Java runtime in the current startup log.
Verify there is a single AntiPopup JAR and compare its digest, descriptor
and startup metadata with the retained copy. Activation requires a
Paper-compatible server reporting Minecraft 26.4.1 and the expected protocol
and login packet mapping. The test tools additionally pin the exact server
builds and hashes. Recheck each new build before use. Do not rename a JAR,
add a standalone PacketEvents plugin or suppress JVM access warnings.

## The popup returns

Use a native Java 26.4.1 client. Confirm that the Java-only handler enabled
and compare a new session with a control. An uncertain bridge lookup,
non-TCP transport, login cancellation, missing encoder, timeout or unknown
packet layout leaves the join unchanged. Look for an AntiPopup warning.
Reproduce on an isolated copy using the test matrix.

## Chat appears to be missing

Check whether the sender has a valid chat session and whether the client has
profile verification keys. Compare native signed chat, unsigned player messages
and bridged chat against a no-plugin control. The client can reject messages
after they arrive. See [client validation](integrations.md#client-validation).
Roll back if player-visible delivery regresses. Keep signing and profile
settings unchanged.

## Commands or settings are absent

The modern fork has no `/antipopup` command, permissions, setup, reload,
metrics or configuration. A legacy directory can remain in place. The
plugin neither reads it nor rewrites server profile settings.
