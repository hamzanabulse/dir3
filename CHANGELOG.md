# What is new in Dir3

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
- Checks 32 settings of Windows that attackers count on, and closes 22 of them with one button.
- Holds unknown programs that start at a risky moment and asks you.
- Holds commands that delete the shadow copies and restore points of Windows, if it sees them in time, and asks you.
- Alerts on your phone through ntfy, Telegram or an address of your own.
- Warns your other computers in the same network.
- Night lock for remote access, and an emergency button that cuts the network.
- Replays an attack file by file, shows how it came in, and saves everything for an expert.
- 13 languages.

Not there yet: a digital signature. Dir3 does not update itself: it tells you about a new version, and you install it.
