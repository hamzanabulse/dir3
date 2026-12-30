# What is new in Dir3

## 1.1.1

30 December 2026

This version is about databases of Microsoft SQL Server, which many programs for accounting, tills and stock use.

- **Dir3 now finds them by itself.** It reads in the settings of SQL Server where the databases lie, also when that is the standard folder below “Program Files”, and it finds databases that lie deep inside other folders. Until now it missed those. When the data and the log of a database lay in two folders, it often protected only the folder with the data. After the update Dir3 searches all disks once and protects what it finds. If it leaves a folder out, for example because there are more than a dozen with old copies, the history names it.
- **All files of a database are copied in the same moment.** An SQL Server database has at least two files, the data (.mdf) and the log (.ldf), and SQL Server opens them only when they fit together. Dir3 used to copy one disk after the other. When the two files were on different disks, the copy often could not be opened.
- **They come back together as well.** After an attack, and when you bring a folder back as it was earlier, all files of a database come back as they were in the same moment, also a file that was not hit. SQL Server does not open a mixture of an old and a new file. Or it does open it, and the newest entries are missing without a word, which is worse. The file that was there before is kept with the incident. If only the log was hit and no copy of it fits the data, Dir3 leaves the healthy data as it is and says what can be done. If you bring back only one file of a database by hand, the history names the others that belong to it, and their time.
- **The last state is kept.** When SQL Server stops, or closes a database, Dir3 copies its last state within about a quarter of an hour, all files of it together.

**Repaired**

- A database with many scanned papers in it could be taken for scrambled. Dir3 then passed over its newest copies when it brought the database back.
- In a risky moment Dir3 asks you about programs it does not know. A small program of Windows itself could be among them, when it ended within a few thousandths of a second. Dir3 now finds out first whose it is.
- When many big programs were being read at the same moment, a signed program that touched a hidden bait file could stay frozen without a message. It now goes on as soon as Dir3 knows who made it.
- In rare cases a program could pass for another one that somebody had signed. Dir3 now asks Windows which file really runs.
- When several programs attack together, Dir3 now stops all of them before the alarm appears, and not one after the other.
- Right after an alarm, Dir3 could take the attacker’s next program for a known one. It now asks you about that one as well.
- Windows gives the number of a program that has ended to the next program that starts. When an attacker’s program was already over, Dir3 could freeze an innocent one that had got its number. It now looks at when each of them started.
- When two parts of a signed program touched hidden bait files in the very moment in which Dir3 met it for the first time, it could be frozen. Dir3 now weighs these signs again as soon as it knows who made the program.
- When an alarm about an order against the backups turned into an alarm about scrambled files, Dir3 looked only one minute back. Papers that the same program had ruined before that were on no list and did not come back. It now looks back to the first sign.
- Some ransomware ruins only parts of each file and waits a few seconds after the first ones. Of kinds whose inside Dir3 does not know, such as drawings, old Word and Excel files and the data of special programs, those first files could be kept once more as good ones before anything was noticed. They were then on no list and did not come back. After an alarm, Dir3 now compares its last copies of them once more and brings back the one from before the attack. It also looks closely at every file that was changed or renamed in the minute before the first sign, even if its old date was put back.
- A program that you had allowed for good could be frozen together with others that worked on your files at the same time. And what you said about one alarm could also count for another one in which the same program stood.
- When a part of Windows reached for several files of Dir3 in the same moment, it could be frozen. It now only hears that these files are in use.
- When several programs attack together, the alarm now says of the right one that it was frozen.
- When you put several of your files into the recycle bin, or a cloud program deleted some, while a backup program that nobody has signed was laying its new files, Dir3 could freeze the backup program. It now finds out first who took the files away.
- Later on the day of an attack, an honest program that nobody has signed could be taken for one more attacker, only because it kept a file to itself for a moment: what had been seen of the first one still counted. That no longer happens.
- If two alarms are about the same program, stopping it in one of them now closes the other one too. If you let it go on in one of them, it stays frozen until you have answered the other one as well, and the history now says so.
- Sometimes another program holds the file of a program that you stopped, and Dir3 cannot move it away. Dir3 now tries longer, and the history names the file that stayed.
- Databases that their program locks could fill the disk with the saved copies. Their first copy now waits until there is room for it, as with every other file. When less than 2 GB is free, on a small disk less than a fiftieth of it, Dir3 stops copying and tells you.

If the data and the log of your database are on two disks, copies made by older versions may not open. The first copy after the update is right. And keep the backup of SQL Server or of your program running as well. Let it write into a folder that Dir3 protects.

## 1.1.0

29 December 2026

**New**

- **Dir3 updates itself.** Once a day it asks its page on GitHub for the newest version, downloads it, checks our signature on it and installs it when nobody is using the computer. If no such moment comes for some days, it does so while you work, without opening a window. If the new version does not start, the old one comes back by itself. “Update now” on the home page does it at once. In the settings you can choose that Dir3 only tells you about new versions, or does not look at all. The signature is our own, and Dir3 checks it. It is not the certificate that Windows looks for: Dir3 has none yet, so Windows still warns when you open the setup file yourself. [How it updates itself](README.md#how-it-updates-itself).
- **The first start asks for your e-mail address and nothing else.** The seven pages of questions are gone. If you update from an older version, you are asked once as well. We write when there is a new version, or a new trick of ransomware that you can do something about, at most twice a month. The address goes to Hostinger, the company that sends our letters. Nothing about your computer or your files goes with it. [Privacy](PRIVACY.md) says the rest.
- **The protection begins with the installation.** It does not wait for the address or for an open window. Dir3 protects the desktop, the documents and the pictures of everybody who has an account on the computer, and looks for folders with databases or many documents. The folders of somebody who signs in later for the first time are added within a quarter of an hour. Until now nothing was protected until somebody had opened Dir3 and chosen folders. If you update from an older version, the folders you chose stay as they are.
- **Several people on one computer.** An alarm now opens the window for everybody who is signed in, also when somebody else has Dir3 open already. After an update the icon beside the clock comes back for each of them.
- The home page names the steps that make your protection stronger: a password, alarms on your phone, a try with worthless files, the open doors. You do them when it suits you. After you have set a password, Dir3 shows you the recovery code at once, and it shows you the list of doors before one button closes the easy ones.

**When the disk gets full**

- Dir3 now leaves out files that have no copy yet before it fills your disk: once less than 20 GB is free (a small disk: a tenth of it), small files a little later, or once the size limit is reached and no more than a fifth of the disk, or 200 GB, is free. The home page says how many files have no copy. Free some space or raise the limit, and Dir3 copies them by itself.
- When the saved copies are over their size limit, Dir3 now works out first whether giving up old versions would make enough room. Until now it shortened your history to about a week even when that did not help.

**Repaired**

- If another program is holding a file of Dir3, the setup says so before it stops the protection. Until now it stopped the protection first, tried for some seconds and put everything back.
- If Dir3 was stopped while its saved copies were being moved to another disk, half a copy stayed at the new place, and the next try failed because of it. Dir3 now clears that away by itself, and an update waits until the move is done.
- A bad spot on the disk below the index of the saved copies could keep the protection from starting when Windows reported it as a fault of the whole disk. Dir3 now goes back to its spare index in this case as well.
- If a suspicion turned into a real attack while the window was closed, the window did not open again. It does now.
- If the network dropped in the very second in which Dir3 looked for the copies of another computer, it said that there were none. It now says that the place cannot be reached.
- If you started Dir3 twice in quick succession on a slow or busy computer, two windows could open. The second start now waits for the first window.
- Smaller things: some messages about places in the network came in English only. The desktop, the documents and the pictures now have the names that Windows shows. The search in the help also finds “email”.
- The licence says two new things: Dir3 installs new versions by itself, but never one with other terms, and help or other programs from the maker of Dir3 may cost money. Using Dir3 is free as before, at home and at work.

If you have an older version, run the setup once over it. From then on Dir3 keeps itself up to date. Your settings and all saved copies stay as they are.

## 1.0.2

27 December 2026

- An attacker that is done before Dir3 can freeze it is now known again when it comes back. Until now it could start once more while the attack was still waiting for your decision, for example together with Windows, and nobody held it at its start. A file you had saved in between could then be hurt as well. It is now frozen as soon as it starts. The same is true for a program that you stopped earlier, when it starts before Dir3 does or while the protection is paused.
- After a very fast attack on hundreds of files, the button “Stop it and restore my files” had to wait behind many repeated checks, and the window could lose its connection to the protection. The checks no longer pile up. In our test with 600 scrambled files, all of them were back about one second after the click.
- One damaged page in the index of the saved copies, for example after a bad spot on the disk, could make Dir3 put all saved copies aside and begin anew, or keep the protection from starting. The copies were not lost, but Dir3 could not show them any more. It now goes back to the spare index by itself. If there is none, it builds the index again from the saved copies. One file in the folder of the saved copies that another program is holding, or that the disk cannot read, no longer keeps the protection from starting either.
- While the index was being built again from the saved copies, the nightly tidy-up could delete parts of versions that had not been read yet. It now waits until everything has been read. If the power goes in the middle of it, or another program is holding one of the files, Dir3 remembers what it has not read yet and goes on with it later.
- If the window of Dir3 was opened in the very moment in which the protection started, it could wait a quarter of a minute for an answer. That is repaired.
- Three small faults around the copy outside (on a disk, in a network folder or in S3 storage) are repaired. If Dir3 wrote its list of saved versions there in the very moment of the nightly tidy-up, a new computer could later call the copy damaged although it was sound. Versions that had been set aside after damage on this computer and then came back were missing from that list until the next complete one was written. And opening the copy could fail with “The file is open in another program”, because an antivirus program was just looking at one of our own files. After the update, Dir3 writes one complete list by itself.
- If the connection broke while a copy outside was being opened, every further try failed until Windows was restarted, or the copy was called damaged although only the disk or the network was gone. Now Dir3 says that the place cannot be reached, and the next try works at once.
- Smaller things: a script of yours is no longer frozen only because its command line looks like that of an attacker. When two people are signed in to one computer, a program that both have used for long goes on for the one who has nothing to do with the attack. A program that you allow by hand is no longer held because you had stopped it before. A program that starts again in the very second of your click follows the same decision. An empty file that an attacker had just made no longer stays behind.
- After the last button of the setup, the window of Dir3 could open behind the folder you had started the setup from, and only its icon in the taskbar showed it. It now opens in front. The window of the setup itself could be hidden in the same way after “Run anyway”. That is repaired as well.
- Tried for the first time, in Windows Sandbox: Windows is restarted while an attack is waiting for your decision, and the attacking program starts again together with Windows. This trial showed us the first fault in this list. Now the protection is running before the desktop appears, it freezes the program at its start, and a file saved just before the restart stays whole.
- On the website: how to keep the downloaded file in Microsoft Edge, step by step.

If you have an older version, install this one over it. Your settings and all saved copies stay as they are.

## 1.0.1

27 December 2026

- Some antivirus programs took version 1.0.0 for something harmful. Dir3 knows the names and commands that attackers use, and these words stood in the middle of its code. They are now in one plain list inside the program, where every examiner can read what they are for. The program that removes Dir3 was two programs joined in one file, which looked suspicious as well. They are now two ordinary files. If your antivirus still complains, please [tell us](https://github.com/hamzanabulse/dir3/issues) and leave the antivirus switched on. [How to check such a warning yourself](https://dir3.app/blog/wacatac-false-positive/).
- A program that locks one field in each of its files is no longer taken for an attacker. Until now this could happen by chance when it changed many files one after the other.
- If a program had saved a file a few seconds before an attacker changed it, Dir3 could freeze that harmless program as well. It now waits until Windows has said who made that very change.
- The setup file is smaller: 45 MB instead of 53 MB. Parts that Dir3 never uses were left out.
- On the website: the number of downloads, and news by e-mail for those who sign up. [Privacy](PRIVACY.md) says what that means for your data.

Your settings and all saved copies stay as they are when you update.

## 1.0.0

26 December 2026

The first public version.

- Freezes a program that scrambles your files, shows its name and restores the damaged files from its own copies.
- Keeps versions of documents, photos and databases, including databases that are open, in an encrypted vault.
- Outside copy on a USB disk, another computer or online storage (S3), encrypted before it leaves.
- Checks 32 settings of Windows that attackers count on, and closes 22 of them with one button each.
- Holds unknown programs that start at a risky moment and asks you.
- Holds commands that delete the shadow copies and restore points of Windows, if it sees them in time, and asks you.
- Alerts on your phone through ntfy, Telegram or an address of your own.
- Warns your other computers in the same network.
- Night lock for remote access, and an emergency button that cuts the network.
- Replays an attack file by file, shows how it came in, and saves everything for an expert.
- 13 languages.

Not there yet: a digital signature. Dir3 does not update itself: it tells you about a new version, and you install it.
