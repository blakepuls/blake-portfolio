---
title: LotusVPN
summary: "My first paid project: a custom-branded Windows app for a client's SoftEther VPN."
thumbnail: /images/projects/lotusvpn/overview.png
private: true
techUsed:
  - C#
  - WPF
year: "2020"
---

LotusVPN was my first paid work. A client on Fiverr ran a VPN on SoftEther and wanted their own interface for it. They sent pictures of exactly how it should look, and I built it to match in C# and WPF.

## Matching the design

None of it looks like a normal Windows app. The windows have no standard frame, so I made the title bar, the close and minimize buttons, and the dragging myself. The buttons and dropdown are restyled too, and the cherry blossom background is animated.

![The settings window, with pink fields for username, password, hub and port beside a cherry blossom background](/images/projects/lotusvpn/settings.png)

## Controlling SoftEther

SoftEther still runs the VPN itself, so the app needed a way to control it from C#. I couldn't work out how, so I made an account on SoftEther's very old forum and asked. The replies pointed me to `vpncmd`, the command-line tool that comes with SoftEther.

When you press Connect, the app starts `vpncmd` with its console window completely hidden, so nobody using the app ever sees it. Then it types in the same commands you would enter by hand:

1. `AccountDisconnect` and `AccountDelete` clear out the last connection.
2. `AccountCreate` makes a new one with the server you picked and the port, hub and username from your settings.
3. `AccountPasswordSet` adds your password.
4. `AccountConnect` starts the connection.

Pressing Disconnect or closing the app runs the first step again, so the connection doesn't stay behind in SoftEther.

One of the forum replies warned that `AccountConnect` reports success right away, whether or not the connection worked. To get the real status, the app runs `AccountStatusGet` every three seconds and looks for "Session Established" in the output. That decides whether the window shows Connect or Disconnect.

## Setup and updates

When it opens, the app downloads a small zip with the server list, links, About text and startup sound. The client could add a server or change a link by replacing that file, without sending everyone a new version.

If SoftEther isn't installed, the app downloads its installer and opens it, then takes you to the settings window to enter your login.

![The startup window, with a progress bar under the words "Getting things ready.."](/images/projects/lotusvpn/installer.png)
