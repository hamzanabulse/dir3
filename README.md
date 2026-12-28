<div align="center">

<img src="docs/mark.svg" alt="" width="84">

# Dir3 (درع): free ransomware protection for Windows

**Dir3 freezes a program that starts scrambling your files and brings the damaged files back from its own copies.**

### [Download Dir3Setup.exe](https://github.com/hamzanabulse/dir3/releases/latest/download/Dir3Setup.exe)

Windows 11 and Windows 10 (1809 or later), 64-bit Intel or AMD · 13 languages · free for private use and at work

[Website](https://dir3.app/) · [Questions and answers](https://dir3.app/questions/) · [My files are encrypted, what now?](https://dir3.app/encrypted/) · [Blog](https://dir3.app/blog/) · [العربية](README.ar.md)

</div>

![A test program scrambles files, Dir3 freezes it, one button brings the files back, and the attack is replayed square by square](docs/film/en.webp)

<sub>Filmed in the program itself, on a pretend office computer. The attacker is a harmless test program. [The whole film, 43 seconds](https://dir3.app/#how)</sub>

**Read this before you install it**

- **It is new.** One person makes it, and no independent laboratory has tested it yet.
- **It is not signed with a certificate yet,** so your browser and Windows may show a warning. [Check the file first](#check-your-download). If Smart App Control is switched on in your Windows 11, it blocks Dir3 completely. Do not switch it off for Dir3.
- **It is closed source.** This repository holds the releases and the documents. The “Source code” archives that GitHub adds to every release contain only these documents.
- **Nothing is protected until you choose your folders.** Dir3 asks for them when you open it for the first time.

## What it does not do

- It does not unlock files that are already encrypted. For those, look on [No More Ransom](https://www.nomoreransom.org/).
- It does not replace your antivirus. Keep it switched on.
- It does not stop every attack. Files may be damaged before a program is frozen, usually a few, with a very fast attacker many, and somebody with administrator rights on the computer can remove Dir3 itself. So give it a password, and keep a copy of your files outside the computer.
- It does not prevent the theft of files.
- It does not run on Windows 7 or 8 or on ARM processors. It has not been tried on Windows Server.

## What it does

| | |
|---|---|
| **Before an attack** | Checks [32 settings](https://dir3.app/doors/) that attackers count on: Remote Desktop, AnyDesk with a permanent password, SMB1, a firewall that is off, accounts without a password. 22 of them can each be closed with one button, and most changes can be undone. |
| | Copies documents, photos and databases as they change, including databases that are open, and keeps the old versions for 60 days or as long as you choose. |
| | Hides a few bait files among yours. No ordinary program touches them. |
| | Holds an unknown program that starts at a risky moment, for example while somebody is connected remotely, and asks you. |
| **During an attack** | Judges a program by what it does to your files, not by its name. It suspends the program and does not delete anything. You decide. |
| | Holds commands that delete the shadow copies and restore points of Windows, if it sees them in time, and asks you. |
| | Sends a message to your phone, if you have switched that on, and warns your other computers in the same network, if you have joined them in a group. |
| **After an attack** | One button ends the program and brings the files back to their last good version. The scrambled files are put aside, not deleted. |
| | Shows who started the program, who was signed in and which doors were open, and replays the attack file by file with the real times. |

How it notices an attack, in short: it follows file changes and new programs through Windows’ own event tracing (ETW), looks at whether files lose their type and turn into data that looks random, whether many of them get the same new extension, whether ransom notes appear, and whether a bait file is touched. There is no kernel driver, and nothing is injected into other programs. The price: Dir3 sees a change after it has happened, not before, so it cannot block the first writes. That is why it keeps copies.

## What it changes on your computer

| What | Where |
|---|---|
| Program | `C:\Program Files\Dir3`, about 166 MB |
| Saved copies, settings, log | `C:\ProgramData\Dir3`, at most 100 GB unless you change it. Copies are compressed and encrypted (AES-256-GCM), and ordinary programs cannot open the folder. When the disk has less than 10 GB free (a small disk: less than a twentieth), Dir3 makes no new copies, tells you, and keeps watching. You can move the copies to another disk inside the computer. |
| Other folders | `%LOCALAPPDATA%\Dir3` for each user (log, size and place of the window), `C:\Windows\Logs\Dir3` (log of the setup), and after an attack a folder “Dir3 Quarantine” on the disk where scrambled files were put aside |
| Service | `Dir3Guard`, shown as “Dir3 Ransomware Guard”. It starts with Windows, in safe mode too, and runs as SYSTEM, because it has to see and suspend any program. It cannot be stopped from the list of services, so that an attacker cannot simply switch it off. You can pause Dir3 in its window, for up to eight hours, and remove it in the Windows settings. |
| Scheduled tasks | “Dir3 Watchdog” checks one minute after Windows starts, and then every five minutes, that the service is running. It starts the service again, and puts it back if it was removed. “Dir3 Cleanup” exists only after a removal, if you asked for the saved copies to be deleted: it deletes `C:\ProgramData\Dir3` after seven days. Copies that you moved to another disk are not deleted. The setup names their folder. |
| Menus and icons | An icon beside the clock, an entry in the start menu, a shortcut on the desktop unless you untick it, and one entry in the right-click menu of files and folders |
| Registry | `HKLM\SOFTWARE\Dir3`, the entry in the list of installed programs, a start entry under `Run` for the icon, the service with two entries under `SafeBoot`, and the right-click entry. Entries that would keep Dir3’s own programs from starting (`Image File Execution Options`, `SilentProcessExit`) are deleted. |
| Your folders | A few hidden bait files in the folders you protect. You can remove them on the page “Protected folders”. |
| Windows Firewall | Rules in a group of their own, all with names that begin with “Dir3”. They block for the night lock, for the emergency button, for file sharing during an attack (TCP 139 and 445) and to shut out an infected computer. If you make a group of your computers, one more rule lets UDP port 47653 in from the local network. If the firewall is off, Dir3 switches it on while a blocking rule is needed, and off again afterwards. |
| Windows settings | What you change yourself on the page “Open doors”. And if you stop an attacking program after an incident, its start entries, tasks and services are switched off. |

While Dir3 makes copies of open databases it also makes shadow copies of its own and removes them again.

## What leaves your computer

Nothing goes to the maker of Dir3. There is no account, no advertising and no statistics. These are all the connections Dir3 can make:

| What | When | Where to | What is in it |
|---|---|---|---|
| Newest version | Once a day for each person who is signed in, and again after three hours if GitHub cannot be reached. Can be switched off in the settings. | `version.txt` of the newest release in this repository | A plain HTTPS request for the file, made by the window program of the signed-in user, not by the service, with the proxy settings of that user. GitHub sees your internet address. |
| Phone alerts | Off until you switch them on | ntfy, Telegram or an address of your own | The computer’s name and what happened |
| Sign of life | Off until you switch it on | The address you enter, every ten minutes | A plain request that names the program (`Dir3/1.0`) and nothing else, so that the service there can warn you when it stops |
| Outside copy | Off until you add one | A disk, another computer or S3 storage of your choice | Your files, encrypted before they leave. Only your recovery code opens them on another computer. |
| Group of your computers | Off until you make one | Your own network, UDP port 47653 (multicast 239.255.77.3, the broadcast address and the known members) | Short encrypted messages, such as “this program is attacking me”. When a member goes quiet, the others also try to connect to its TCP ports 445, 135, 139 and 3389 and send an ARP request, only to see whether it is switched on. No data goes there. |
| Name look-up | When an attack comes from another computer in your network, or goes to one | The name server or the computers of your network, through Windows | The name of that computer |

Dir3 never downloads or installs a new version by itself. It only tells you that there is one.

## Check your download

Get Dir3 only from [this page](https://github.com/hamzanabulse/dir3/releases) or from the [website](https://dir3.app/). Your browser may hold the file back, because few people have downloaded it so far. Open the list of downloads and choose to keep it. In Microsoft Edge, point at the file in that list, click the three dots and “Keep”, then the small arrow beside “Delete”, and choose “Keep anyway”. Then compare the SHA-256 hash of your file with the one in `SHA256SUMS.txt` of the same release:

```powershell
Get-FileHash .\Dir3Setup.exe
```

This shows that the download is complete and is the file of this release. It does not show who made it. Only a signature could, and Dir3 has none yet.

When you open the file, a blue window may say that Windows protected your PC, because Windows does not know the file yet. If the hash is right, choose “More info”, then “Run anyway”. Windows then asks whether an app from an unknown publisher may make changes to your device: choose “Yes”. If the hash is different, delete the file and [report it](https://github.com/hamzanabulse/dir3/issues/new/choose).

If your antivirus complains about Dir3, leave it switched on and [tell us](https://github.com/hamzanabulse/dir3/issues/new/choose) its name and what it said. We report the mistake to its maker. Some of them took version 1.0.0 for something harmful, because Dir3 knows the names and commands that attackers use. What the engines say about a file can be read by its hash on [VirusTotal](https://www.virustotal.com/). [How to tell a false alarm from a real one](https://dir3.app/blog/wacatac-false-positive/).

## How it was tested

All tests so far are the maker’s own. Nobody independent has repeated them.

- Before a release, 1058 automatic tests of the engine and 509 of the setup have to pass. They run on Windows 11 and include harmless programs that scramble files in dozens of ways: fast, slow, from several processes, with the dates put back, around the bait files. An attack that comes over the network is only simulated.
- The real installer and the installed service were tried in Windows Sandbox (Windows 11, version 24H2), a separate Windows that is thrown away after every run: installing, updating, repairing and removing, 17 harmless practice attacks, 77 dangerous commands, attempts to switch Dir3 off, and a restart of Windows while an attack was waiting for an answer and the attacking program came back together with Windows. All 77 commands were held before they had done anything. The fastest attacks had scrambled every file before they were stopped. In all of them every damaged file came back byte for byte.
- Not tried yet: real ransomware, Windows 10, safe mode, a network of several real computers, and weeks of daily work.

You can try it yourself. The page “Try the protection” makes 40 worthless files in a folder of its own and starts a small program that scrambles only those, the way ransomware does.

## Why is the source closed?

Because its maker has decided so. You are right to ask for more than trust. This is what you can check without the source: the two lists above, with any network monitor and with Process Monitor; the hash of every release; and the behaviour in a virtual machine, before you put Dir3 on a computer that matters. If you find something that is not in these lists, [report it](https://github.com/hamzanabulse/dir3/issues/new/choose). It will be corrected here or in the program.

## For administrators

Run these commands as an administrator. The first installs or updates without a window. The second removes Dir3 and keeps the saved copies. The third removes it and deletes the saved copies after seven days.

```powershell
.\Dir3Setup.exe --quiet
& "C:\Program Files\Dir3\Dir3Remove.exe" --remove --quiet
& "C:\Program Files\Dir3\Dir3Remove.exe" --remove --quiet --data
```

- **After a quiet installation nothing is protected yet.** Somebody has to open Dir3 on that computer and choose the folders.
- There is no central console and no group policy. The folders, the password and all other settings are made in the window of each computer. None of them can be set on the command line.
- If a password is set for Dir3, it can be neither updated nor removed quietly (exit code 10), because the password is asked for in a window. If no password is set, an update or a removal is refused while somebody is connected remotely, and for an hour after that (exit code 14). This does not apply in the first hour after the first installation: if you only ever reach the computer remotely, set a password in that hour.
- `--lang en` sets the language (also ar, tr, de, fr, es, pt, ru, ur, fa, hi, id, zh). Without it a new installation takes the language of Windows.
- The log is `C:\Windows\Logs\Dir3\setup.log`.

| Exit code | Meaning |
|---|---|
| 0 | done |
| 1 | unexpected fault |
| 2 | this Windows or this processor is not supported |
| 3 | a newer version is already installed |
| 4 | less than 1 GB free |
| 5 | the setup file is damaged |
| 6 | the new service did not start |
| 7 | the installed version could not be stopped |
| 8 | files are in use or wait for a restart |
| 9 | another setup is running |
| 10 | the Dir3 password is needed |
| 11 | the password was wrong |
| 12 | the earlier version could not be put back |
| 14 | somebody is connected remotely, or was within the last hour, and Dir3 has no password |
| 15 | no administrator rights |

After 2 to 11, 14 and 15 everything is as it was before.

## Help, security, privacy

- [Questions and answers](https://dir3.app/questions/), the same text as in the program
- [Guides and comparisons](https://dir3.app/blog/): ten programs against ransomware side by side, how to protect the database of an accounting program, and what OneDrive, Google Drive and Dropbox can do
- [Report a fault, or a harmless program that Dir3 stopped](https://github.com/hamzanabulse/dir3/issues/new/choose). Everybody can read what you write there.
- No GitHub account, or your files are encrypted and you do not know what to do next? Write to [info@dir3.app](mailto:info@dir3.app), in English or Arabic if you can.
- [Report a security hole](SECURITY.md) privately
- [Privacy](PRIVACY.md) · [What is new](CHANGELOG.md) · [Licence](LICENSE.md)

Dir3 has nothing to do with DIR3, the Spanish directory of public offices, or with other programs of the same name. Windows is a trademark of Microsoft. Dir3 has no connection with Microsoft or with the other companies named here.
