# AntiPopup

## Behavior

- No commands, permissions, configuration, per-player toggle, metrics or
  persistent plugin data. Existing legacy files are ignored.
- Only a permitted, synchronous configuration exit for an active Java TCP
  socket can receive a handler. The handler waits for the play encoder and
  removes itself after the first login, on disconnect, on disable or on timeout.
- The private PacketEvents codec must reproduce the entire original frame
  except the final boolean. Unrecognized or cancelled packets keep their
  original behavior. The plugin never initializes the global injector.
- Geyser local channels are skipped. Installed Floodgate and Geyser APIs must
  exclude a Bedrock player by UUID before a TCP login is eligible. A separate
  proxy that hides the original transport and supplies no local bridge identity
  is outside this guarantee. See [integrations](docs/integrations.md).
