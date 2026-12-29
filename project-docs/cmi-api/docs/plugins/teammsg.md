# TeamMsg

TeamMsg combines the existing 1MBStaffMsg and NotableMsg features into one staff-facing jar. The two behaviors remain independent modules: StaffMsg still extends CMI staff chat and NotableMsg still owns the private `/n` channel.

## How Staff Use It

Available features include:

- the existing `/s`, `/staffmsg`, `/cmi staffmsg`, and `/1mbstaffmsg` recent-history workflow;
- the existing `/n` notable/community-assistant channel, runtime toggle, recent history, and DiscordSRV bridge
- the same StaffMsg and NotableMsg prefixes, commands, permissions, placeholders, translations, and data paths used before consolidation;
- one TeamMsg lifecycle switch for making both modules active or dormant;
- independent StaffMsg and NotableMsg module switches for live isolation and hotfixes;
- a global debug logging switch without changing either channel's normal behavior.

Detailed module references remain available in [1MBStaffMsg](staffmsg.md) and [NotableMsg](notablemsg.md).

The `/n on` choice applies to subsequent chat messages while NotableMsg is running. The module clears that choice when disabled or restarted. Check `/n status` before sending private text after a restart.

## Commands

```text
/teammsg status
/teammsg module <staffmsg|notablemsg> <true|false>
/teammsg admin reload
/teammsg reload
/teammsg debug true
/teammsg debug false
/teammsg debug enable true
/teammsg debug enable false
```

`debug true|false` changes TeamMsg diagnostic logging. `debug enable true|false` changes the whole feature lifecycle. A dormant TeamMsg jar stays loaded and green in `/plugins`, but neither hosted module handles chat until it is activated again.

The original module commands are unchanged:

```text
/1mbstaffmsg [recent|status|reload|info|help|debug]
/n [message|toggle|on|off|status|recent|reload]
```

## Permissions

```text
onembcmi.teammsg.admin
cmi.command.staffmsg
onembcmi.staffmsg.admin
onembcmiapi.notablemsg
onembcmiapi.notablemsg.admin
onembcmi.notablemsg.admin
```

`onembcmi.teammsg.admin` controls the parent lifecycle, module switches, reload, and global debug mode. Existing module permissions retain their previous meaning.

## Placeholders

```text
%onembcmi_teammsg.enabled%
%onembcmi_teammsg.debug%
%onembcmi_teammsg.modules.staffmsg.enabled%
%onembcmi_teammsg.modules.notablemsg.enabled%
```

All `%onembcmi_staffmsg_*%` and `%onembcmi_notablemsg_*%` placeholders remain registered as compatibility namespaces while their module is active.
