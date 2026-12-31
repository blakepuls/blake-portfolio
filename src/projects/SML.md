---
title: Skyrim Mod Loader
summary: A mod loader that hooks Windows file calls, so Skyrim sees mods that were never copied into its folder.
thumbnail: /images/projects/skyrim-mod-loader/mods-dark.png
thumbnailLight: /images/projects/skyrim-mod-loader/mods-light.png
sourceCodeLink: https://github.com/blakepuls/skyrim-mod-loader
techUsed:
  - C++
  - Go
  - Wails
  - React
  - TypeScript
year: Current
---

I've been modding Skyrim since I was a kid, and every return to the game usually turns into a new modpack. Mod Organizer 2 and Wabbajack already handle most of that. I wanted to know how they worked, so I started building my own.

Each mod stays in its own folder. When Skyrim starts, a virtual file system makes the enabled mods look like they're all sitting in the game's `Data` folder. Turn a mod off and it's gone the next time you launch, with nothing to clean up.

## The virtual file system

The app works out which mod provides each file and writes that list to shared memory. A C++ DLL loaded into Skyrim reads it and uses Microsoft Detours to hook the NT functions in `ntdll.dll`, the layer underneath the normal Windows file calls:

- `NtCreateFile` and `NtOpenFile` open files and folders. When Skyrim asks for a texture that a mod replaces, the DLL opens the mod's copy.
- `NtQueryAttributesFile` and `NtQueryFullAttributesFile` check whether something exists.
- `NtQueryDirectoryFile` and `NtQueryDirectoryFileEx` list folders. The DLL adds the mods' files to the results.

## Working out what Skyrim wants

Redirecting a file was the easy part. The hard part was learning how Skyrim looks for files in the first place. I had the DLL log the game's file calls, and whenever a mod didn't load, I compared what the game had asked for with what should have been there.

The first problem was timing. SkyUI worked, but a big mesh mod did nothing, and the log showed that Skyrim never asked for a single one of its meshes. My DLL was loading as an SKSE plugin, after the game had already looked for loose files. Mod Organizer 2 gets in before the game runs its first instruction, so I did the same. The app starts SKSE's launcher with the DLL already inside, and the DLL passes itself on to Skyrim.

The meshes still didn't load. This time the log showed the game checking for `Data\meshes` before anything else. Skyrim's own files are packed into archives, so a clean install doesn't have that folder, and without it the game ignores every loose mesh. The file system now reports folders that aren't on the disk.

Plugins took the longest. The log had 306 folders opened and none of them listed, which shouldn't have been possible. Newer versions of Windows list folders through `NtQueryDirectoryFileEx`, and I had only hooked the older function. Hooking both got the listings working, but plugins still didn't load. More logging showed Skyrim opening them relative to a folder handle it already had, and my hooks skipped any call that did that.

The worst bug froze the game before it opened a window, but only some of the time. Detours pauses the game's threads while it installs hooks, then resumes them. I was closing my handles to those threads too early, so they never woke up.

## Conflicts and load order

Two mods often change the same file. The one lower in the list wins, and selecting a mod shows every file it wins or loses, and to which mod.

Plugins have their own order, and one that loads before something it depends on won't work. The app can sort them using LOOT's library and its community rules.

![The load order tab, with Skyrim's five official master files locked at the top and the other plugins below them](/images/projects/skyrim-mod-loader/load-order-dark.png)

## Version history for modpacks

It's easy to break a modpack and hard to remember what you changed. Each pack has a history that works a lot like Git. You can commit it, see what changed, branch off to try something, and go back if it goes badly. Files are stored by their contents, so a file that didn't change between commits is only kept once.

## Installing and sharing

You can drag in a mod archive or use the download button on Nexus. If the mod has an installer with options, the app walks you through them. It can also install the version of SKSE, the script extender many mods need, that matches your copy of the game.

A finished pack exports as one file with the mods, their order, and the game settings inside. Someone else can import it without downloading each mod again.

## Running other tools

Modders also use tools like xEdit and DynDOLOD, which need to see the same files the game does. The app launches them inside the virtual file system. Anything they write to `Data` goes into a separate folder for that pack, and you can turn that folder into a mod.

The project is still in progress, and the code is [on GitHub](https://github.com/blakepuls/skyrim-mod-loader).
