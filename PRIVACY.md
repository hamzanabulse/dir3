# Privacy

Last changed: 28 December 2026

**In short:** Dir3 works on your computer. The maker of Dir3 gets no files and no account data from it. The maker sees a few totals, for example how often the setup file was downloaded, and everybody can see [the same numbers](https://dir3.app/numbers/). On the website, Microsoft Clarity also shows the maker how the pages are used. There is no account.

## The program

**What stays on your computer.** The saved copies of your files, the settings, the history and the incidents are in `C:\ProgramData\Dir3`. When Dir3 freezes a program, it also keeps a picture of that program’s memory for a later examination. This picture may contain passwords. It is stored encrypted, opens only on this computer, and never leaves it unless you save the incident for an expert yourself.

**The one connection that is on from the start.** Once a day, for each person who is signed in to Windows, Dir3 reads the number of the newest version from a small file on GitHub. If GitHub cannot be reached, it tries again after three hours. The request says nothing about you or your computer. GitHub sees your internet address, as with every website, and counts how often the file is read. Nobody but GitHub sees the addresses. You can switch this off in the settings.

**What you can switch on yourself:**

- **Phone alerts** go through ntfy, Telegram or an address of your own. They contain the name of the computer and what happened, for example the name of a program or a folder. These services can read the messages. On ntfy.sh, everybody who knows the name of your topic can read them too. That is why Dir3 suggests a long random name. Keep it to yourself.
- **The sign of life** calls the address you enter every ten minutes. The call names the program (Dir3) and nothing else. The service there sees your internet address and when the calls stop.
- **The outside copy** goes to a disk, to another computer or to online storage that you choose. Your files and their names are encrypted before they leave. Whoever runs the storage sees the name of the computer, how much there is and when it changes, but cannot open the files. The maker of Dir3 has no access.
- **A group of your own computers** exchanges short encrypted messages inside your network. When one of them goes quiet, the others check whether it is still switched on.

## The website

The website of Dir3 is on GitHub Pages. It sets no cookies. GitHub, which runs the servers, stores the internet addresses of visitors for security. The download comes from GitHub as well. More about this: [GitHub’s privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

**How we count.** When you come to the website from somewhere else, and when you press the download button, your browser fetches three files of one byte each from GitHub. Their names say what kind of site you came from (for example “google”), which country the time zone of your computer belongs to, and which page you opened. GitHub counts how often each file is fetched. So the maker of Dir3 sees totals and never who you are, and [you see the same totals](https://dir3.app/numbers/). The word for the site you came from goes along in the address to the next page of our website and is taken out there at once. Nothing is fetched when your browser asks not to be tracked (Do Not Track or Global Privacy Control). You can also [switch the counting off](https://dir3.app/numbers/#out) for your browser. It then remembers that, and nothing else.

**How the pages are used.** We want to see what is hard to find or to understand on this website. For that we use Microsoft Clarity. While a page is open, Clarity sends to Microsoft what the page shows, where you scroll, move the pointer and press, which site you came from, and which device, browser and country you use. The maker of Dir3 sees this as a replay of the visit and as a map of all presses. What you type into a field is hidden before it is sent. Clarity runs here without cookies, so it takes every page you open for a new visitor.

Microsoft sees your internet address. It keeps the replays for 30 days, some of them for up to nine months, and the maps for up to nine months. It may also use what it receives for its own products and for advertising, as described in [Microsoft’s privacy statement](https://privacy.microsoft.com/en-us/privacystatement).

Clarity does not run on the page for people whose files were just encrypted. It does not run when the time zone of your computer belongs to the European Union, Iceland, Liechtenstein, Norway, Switzerland or the United Kingdom. It does not run when your browser asks not to be tracked, or when you have [switched it off](https://dir3.app/numbers/#out) together with the counting. The program Dir3 has nothing to do with Clarity and sends nothing there.

Google also shows the maker of Dir3 which searches this website appeared in, how often and in which countries, and GitHub shows how often the project page was opened. These are totals as well.

**The number of downloads** on the first page comes from GitHub. Your browser asks GitHub for it when the page opens, and again every five minutes while you look at it. GitHub sees your internet address, as it does for the page itself.

**News by e-mail.** Nothing is sent before you type your address and press the button. Then your browser hands the address to Hostinger, the company that sends the letters. Hostinger keeps it for us, together with the day you signed up and the language of the letters. You get one letter with a button, and you are on the list only after you have pressed it. Hostinger shows the maker of Dir3 whether a letter was opened and which link in it was pressed. The address is used for these letters only and is given to nobody else. Every letter has a link to unsubscribe. If you want your address deleted, write to [info@dir3.app](mailto:info@dir3.app). More about this: [Hostinger’s privacy policy](https://www.hostinger.com/legal/privacy-policy).

## Who is responsible

Dir3 is made by one person, who publishes under the GitHub account [hamzanabulse](https://github.com/hamzanabulse). You reach the maker at [info@dir3.app](mailto:info@dir3.app), or through an issue or a private report on GitHub.

## When you write

Everybody can read what you write in an issue on GitHub. Take out names, addresses and phone numbers first, from pictures too. A private report of a security hole is kept at GitHub. Apart from GitHub, only you and the maker of Dir3 can read it. What you send is used only to answer you and to repair faults.

**A letter to [info@dir3.app](mailto:info@dir3.app)** lies in a mailbox at Hostinger, the company that runs the mail service. The maker of Dir3 reads it and uses it only to answer you and to repair faults. It is deleted when you ask for that. Please send no passwords and no papers of other people.

A report stays on GitHub until it is deleted. You can change or delete your own words there at any time. If you want a whole report removed, say so in it, and it will be deleted.

## Donations

If you send something through Binance Pay, Binance shows the maker of Dir3 your nickname there and the amount. They are not used for anything.


## Changes

If something here changes, it is noted in the [list of changes](CHANGELOG.md) of the version that brings it.

28 December 2026: the website counts visits and presses on the download button, in the way described above under “How we count”. It also uses Microsoft Clarity, in the way described under “How the pages are used”.
