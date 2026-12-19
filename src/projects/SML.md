---
title: Skyrim Mod Loader
summary: A mod loader and modpack builder that never touches the game install.
thumbnail: /images/projects/skyrim-logo-dark.png
sourceCodeLink: https://github.com/username/myproject
blogPostLink: N/A
private: true
techUsed:
  - C++
  - Go
  - Wails
year: Current
---
I've been modding Skyrim since I was a kid, and every return to the game usually turns into a new modpack. Tools like Wabbajack help reproduce a mod setup through the Nexus API, but I wanted to understand that space more deeply and build something closer to the workflow I wanted.
#
The project is my attempt at a custom mod loader and modpack builder instead of relying only on Mod Organizer 2.
#
To make that work, I am building a virtual file system in C++. It is loaded through a DLL injected into Skyrim, letting the game read modded files from a separate directory while leaving the game install itself alone.
#
For the interface, I am using Wails with Go and WebView2. That part of the project handles modpack creation, configuration, and replication through the Nexus API.
#
The repository is private while the VFS and frontend are still taking shape.
