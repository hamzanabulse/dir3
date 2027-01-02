<div align="center">

<img src="docs/mark.svg" alt="" width="84">

# Dir3 (درع): free ransomware protection for Windows

**Dir3 freezes a program that starts scrambling your files and brings the damaged files back from its own copies.**

### [Download Dir3Setup.exe](https://github.com/hamzanabulse/dir3/releases/latest/download/Dir3Setup.exe)

or in PowerShell: `winget install dir3 -s winget`

Windows 11 and Windows 10 (1809 or later), 64-bit Intel or AMD · 13 languages · free for private use and at work

[Website](https://dir3.app/) · [Questions and answers](https://dir3.app/questions/) · [My files are encrypted, what now?](https://dir3.app/encrypted/) · [Blog](https://dir3.app/blog/) · [العربية](README.ar.md)

</div>

![A test program scrambles files, Dir3 freezes it, one button brings the files back, and the attack is replayed square by square](docs/film/en.webp)

<sub>Filmed in the program itself, on a pretend office computer. The attacker is a harmless test program. [The whole film, 43 seconds](https://dir3.app/#how)</sub>

**Read this before you install it**

- **It is new.** One person makes it, and no independent laboratory has tested it yet.
- **It is not signed with a certificate yet,** so your browser and Windows may show a warning. [Check the file first](#check-your-download). If Smart App Control is switched on in your Windows 11, it blocks Dir3 completely. Do not switch it off for Dir3.
- **It is closed source.** This repository holds the releases and the documents. The “Source code” archives that GitHub adds to every release contain only these documents.
- **It asks for your e-mail address** when you open it for the first time, and for nothing else. Here is [what happens with the address](#what-leaves-your-computer). The protection does not wait for it: it begins with the installation.

## What it does not do

- It does not unlock files that are already encrypted. For those, look on [No More Ransom](https://www.nomoreransom.org/).
- It does not replace your antivirus. Keep it switched on.
- It does not stop every attack. Files may be damaged before a program is frozen, usually a few, with a very fast attacker many, and somebody with administrator rights on the computer can remove Dir3 itself. So give it a password, and keep a copy of your files outside the computer.
- It does not prevent the theft of files.
- It does not run on Windows 7 or 8 or on ARM processors. It has not been tried on Windows Server.

## What it does

| | |
|---|---|
| **From the first minute** | Protects the desktop, the documents and the pictures of everybody who has an account on the computer, then looks for folders with databases or many documents. The folders of somebody who signs in later for the first time are added within a quarter of an hour. You add what is missing and take out what you do not want. |
| **Before an attack** | Checks [32 settings](https://dir3.app/doors/) that attackers count on: Remote Desktop, AnyDesk with a permanent password, SMB1, a firewall that is off, accounts without a password. 22 of them can each be closed with one button, and most changes can be undone. |
| | Copies documents, photos and databases as they change, including databases that are open (all files of an SQL Server database in the same moment), and keeps the old versions for 60 days or as long as you choose. |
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
| Program | `C:\Program Files\Dir3`, about 167 MB |
| Saved copies, settings, log | `C:\ProgramData\Dir3`. The size limit is 100 GB unless you change it. While more than a fifth of the disk, or more than 200 GB, is free, the copies may go beyond it, so that every file gets one. Otherwise files that have no copy yet get none once the limit is reached, or once less than 20 GB is free (a small disk: a tenth), small files a little later. The window says how many have none. Copies are compressed and encrypted (AES-256-GCM), and ordinary programs cannot open the folder. When the disk has less than 10 GB free (a small disk: less than a twentieth), Dir3 makes no new copies at all, tells you, and keeps watching. You can move the copies to another disk inside the computer. |
| Other folders | `%LOCALAPPDATA%\Dir3` for each user (log, size and place of the window), `C:\Windows\Logs\Dir3` (log of the setup), and after an attack a folder “Dir3 Quarantine” on the disk where scrambled files were put aside |
| Service | `Dir3Guard`, shown as “Dir3 Ransomware Guard”. It starts with Windows, in safe mode too, and runs as SYSTEM, because it has to see and suspend any program. It cannot be stopped from the list of services, so that an attacker cannot simply switch it off. You can pause Dir3 in its window, for up to eight hours, and remove it in the Windows settings. |
| Scheduled tasks | “Dir3 Watchdog” checks one minute after Windows starts, and then every five minutes, that the service is running. It starts the service again, and puts it back if it was removed. “Dir3 Update” exists only while Dir3 updates itself: it starts the setup, and starts it again if the computer was switched off in the middle. “Dir3 Cleanup” exists only after a removal, if you asked for the saved copies to be deleted: it deletes `C:\ProgramData\Dir3` after seven days. Copies that you moved to another disk are not deleted. The setup names their folder. |
| Menus and icons | An icon beside the clock, an entry in the start menu, a shortcut on the desktop unless you untick it, and one entry in the right-click menu of files and folders |
| Registry | `HKLM\SOFTWARE\Dir3`, the entry in the list of installed programs, a start entry under `Run` for the icon, the service with two entries under `SafeBoot`, and the right-click entry. Entries that would keep Dir3’s own programs from starting (`Image File Execution Options`, `SilentProcessExit`) are deleted. |
| Your folders | A few hidden bait files in the folders you protect. You can remove them on the page “Protected folders”. |
| Windows Firewall | Rules in a group of their own, all with names that begin with “Dir3”. They block for the night lock, for the emergency button, for file sharing during an attack (TCP 139 and 445) and to shut out an infected computer. If you make a group of your computers, one more rule lets UDP port 47653 in from the local network. If the firewall is off, Dir3 switches it on while a blocking rule is needed, and off again afterwards. |
| Windows settings | What you change yourself on the page “Open doors”. And if you stop an attacking program after an incident, its start entries, tasks and services are switched off. |

While Dir3 makes copies of open databases it also makes shadow copies of its own and removes them again.

## What leaves your computer

One thing goes to the maker of Dir3: the e-mail address you enter at the first start. There is no advertising, and there are no statistics. These are all the connections Dir3 can make:

| What | When | Where to | What is in it |
|---|---|---|---|
| Your e-mail address | When you enter it at the first start, or change it in the settings | Hostinger (`reach.hostinger.com`), the company that sends our letters | The address and nothing else. Hostinger sees your internet address. The first letter asks you to confirm with the button “Confirm your email”. If you do not, no other letter follows, and Dir3 works all the same. |
| New versions | Once a day, and again after three hours if GitHub cannot be reached. In the settings you can choose that Dir3 only tells you about new versions, or never asks. | The newest release in this repository: `update.txt` (or `version.txt` if that cannot be read), and `Dir3Update.exe` when there is a newer version | Plain HTTPS requests for these files, made by the service. If the service has not reached GitHub for three days, the window of Dir3 asks for `update.txt` itself, once a day. The requests say nothing about you or your computer. GitHub sees your internet address. |
| Phone alerts | Off until you switch them on | ntfy, Telegram or an address of your own | The computer’s name and what happened |
| Sign of life | Off until you switch it on | The address you enter, every ten minutes | A plain request that names the program (`Dir3/1.0`) and nothing else, so that the service there can warn you when it stops |
| Outside copy | Off until you add one | A disk, another computer or S3 storage of your choice | Your files, encrypted before they leave. Only your recovery code opens them on another computer. |
| Group of your computers | Off until you make one | Your own network, UDP port 47653 (multicast 239.255.77.3, the broadcast address and the known members) | Short encrypted messages, such as “this program is attacking me”. When a member goes quiet, the others also try to connect to its TCP ports 445, 135, 139 and 3389 and send an ARP request, only to see whether it is switched on. No data goes there. |
| Name look-up | When an attack comes from another computer in your network, or goes to one | The name server or the computers of your network, through Windows | The name of that computer |

## How it updates itself

- **Only what we have signed.** `update.txt` names the newest version and the size and SHA-256 hash of its setup. The text carries a signature (ECDSA P-256), and Dir3 believes it only if the signature fits the public key that is built into the program. The private key was made in the security chip of the maker’s computer and cannot be copied out of it. Somebody who got into this GitHub account could keep a new version from you, but could not give you a false one. Dir3 never goes back to an older version.
- **When nobody is using the computer.** Everybody who is signed in has locked the computer or has not touched it for ten minutes, no game is running, and no alarm is waiting for your answer. The first ten minutes after Windows has started never count as such a moment. Not all computers begin at once: within two days each one has its turn, so that a bad version can be taken back in time. If no such moment comes for three more days, Dir3 also updates itself while somebody is working, for a few seconds and without a window. A version that closes a security hole or repairs a serious fault does not wait for its turn, and after two hours it also comes while somebody is working. You can also press “Update now”.
- **On a metered connection** (so marked in the settings of Windows) it downloads nothing by itself. You get one notification, and “Update now” does the rest.
- **If something goes wrong,** the version before it stays or comes back. When the computer is switched off in the middle, the setup starts again by itself. Your settings, your password and all saved copies stay.
- **If it cannot update itself, the window says so:** when it has not reached GitHub for two weeks, when no calm moment has come for two weeks, or when the page names a newer version without our signature. In the last case there is no download button, and you should not download anything by hand either. If the version is ours, we write about it by e-mail to everybody who has confirmed their address.
- `Dir3Update.exe` is the same file as `Dir3Setup.exe`. It has a name of its own, so that the number of downloads on the website counts what people download, not what installed copies fetch.
- **Version 1.0.2 and older cannot do this yet.** Run the new setup once over them.

## Check your download

Get Dir3 only from [this page](https://github.com/hamzanabulse/dir3/releases) or from the [website](https://dir3.app/), or let winget fetch it: it takes the same file from here and compares its hash by itself. Your browser may hold the file back, because few people have downloaded it so far. Open the list of downloads and choose to keep it. In Microsoft Edge, point at the file in that list, click the three dots and “Keep”, then the small arrow beside “Delete”, and choose “Keep anyway”. Then compare the SHA-256 hash of your file with the one in `SHA256SUMS.txt` of the same release:

```powershell
Get-FileHash .\Dir3Setup.exe
```

This shows that the download is complete and is the file of this release. It does not show who made it. Only a signature could, and Dir3 has none yet.

When you open the file, a blue window may say that Windows protected your PC, because Windows does not know the file yet. If the hash is right, choose “More info”, then “Run anyway”. Windows then asks whether an app from an unknown publisher may make changes to your device: choose “Yes”. If the hash is different, delete the file and [report it](https://github.com/hamzanabulse/dir3/issues/new/choose).

If your antivirus complains about Dir3, leave it switched on and [tell us](https://github.com/hamzanabulse/dir3/issues/new/choose) its name and what it said. We report the mistake to its maker. Some of them took version 1.0.0 for something harmful, because Dir3 knows the names and commands that attackers use. What the engines say about a file can be read by its hash on [VirusTotal](https://www.virustotal.com/). [How to tell a false alarm from a real one](https://dir3.app/blog/wacatac-false-positive/).

## How it was tested

All tests so far are the maker’s own. Nobody independent has repeated them.

- Before a release, 1389 automatic tests of the engine and 522 of the setup have to pass. They run on Windows 11 and include harmless programs that scramble files in dozens of ways: fast, slow, from several processes, with the dates put back, around the bait files. An attack that comes over the network is only simulated.
- The real installer and the installed service were tried in Windows Sandbox (Windows 11, version 24H2), a separate Windows that is thrown away after every run: installing, updating, repairing and removing, 21 harmless practice attacks, 77 dangerous commands, attempts to switch Dir3 off, and a restart of Windows while an attack was waiting for an answer and the attacking program came back together with Windows. All 77 commands were held before they had done anything. The fastest attacks had scrambled every file before they were stopped. In all of them every damaged file came back byte for byte. Version 1.1.0 was also made to update itself there: from a page with a wrong signature, over a line that broke in the middle, with a restart of Windows in the middle of the installation, and to a version that does not start, after which the earlier one came back by itself. Its window was opened 300 times in a row. Version 1.1.1 was tried there with a real Microsoft SQL Server 2022 as well (LocalDB, the engine of the Express edition) that went on writing bills while Dir3 copied its databases. In two rounds, all 58 copies of databases on one disk, or on two disks side by side, opened in SQL Server, and their bills added up. The sandbox can also have a disk that is only a file on another disk, and Windows cannot catch such a pair in one moment: of 28 copies of databases spread over the two, 26 opened.
- Not tried yet: real ransomware, Windows 10, safe mode, a network of several real computers, and weeks of daily work.

You can try it yourself. The page “Try the protection” makes 40 worthless files in a folder of its own and starts a small program that scrambles only those, the way ransomware does.

## Why is the source closed?

Because its maker has decided so. You are right to ask for more than trust. This is what you can check without the source: the two lists above, with any network monitor and with Process Monitor; the hash of every release; and the behaviour in a virtual machine, before you put Dir3 on a computer that matters. If you find something that is not in these lists, [report it](https://github.com/hamzanabulse/dir3/issues/new/choose). It will be corrected here or in the program.

## For administrators

Run these commands in PowerShell as an administrator. The first installs or updates without a window. The second removes Dir3 and keeps the saved copies. The third removes it and deletes the saved copies after seven days. Each one waits until the work is done and then shows the exit code.

```powershell
(Start-Process .\Dir3Setup.exe -ArgumentList '--quiet' -Wait -PassThru).ExitCode
(Start-Process 'C:\Program Files\Dir3\Dir3Remove.exe' -ArgumentList '--remove --quiet' -Wait -PassThru).ExitCode
(Start-Process 'C:\Program Files\Dir3\Dir3Remove.exe' -ArgumentList '--remove --quiet --data' -Wait -PassThru).ExitCode
```

If you call `Dir3Setup.exe` directly, PowerShell does not wait for it, and `$LASTEXITCODE` does not hold its exit code.

Dir3 is also in winget, under the name `hamzanabulse.Dir3`. winget installs it without a window too:

```powershell
winget install --id hamzanabulse.Dir3 --exact --source winget
```

- **A quiet installation protects from the first minute:** the desktop, the documents and the pictures of everybody who has an account on the computer, then folders with databases or many documents. The folders of somebody who signs in later for the first time follow within a quarter of an hour. The first person who opens the window of Dir3 is asked for an e-mail address, once for the whole computer. The protection does not wait for that.
- **Every computer updates itself,** also when a password is set. If you want to decide about new versions yourself, choose “Only tell me” under “Settings”.
- There is no central console and no group policy. The folders, the password and all other settings are made in the window of each computer. None of them can be set on the command line.
- What follows is about a setup that you start yourself, not about the updates that Dir3 installs. If a password is set for Dir3, it can be neither updated nor removed quietly (exit code 10), because the password is asked for in a window. If no password is set, an update or a removal is refused while somebody is connected remotely, and for an hour after that (exit code 14). This does not apply in the first hour after the first installation: if you only ever reach the computer remotely, set a password in that hour.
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
