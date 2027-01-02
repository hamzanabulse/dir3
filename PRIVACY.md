# Privacy

Last changed: 2 January 2027

**In short:** Dir3 works on your computer. One thing goes from it to the maker of Dir3: the e-mail address you enter at the first start. No files, no names of files and nothing about your computer go with it. The maker also sees whether one of our letters was opened and which link in it was pressed. Beyond that there are a few totals, for example how often the setup file was downloaded, and everybody can see [the same numbers](https://dir3.app/numbers/). On the website, Microsoft Clarity also shows the maker how the pages are used. There is no account.

## The program

**What stays on your computer.** The saved copies of your files, the settings, the history and the incidents are in `C:\ProgramData\Dir3`. When Dir3 freezes a program, it also keeps a picture of that program’s memory for a later examination. This picture may contain passwords. It is stored encrypted, opens only on this computer, and never leaves it unless you save the incident for an expert yourself.

**Other people on this computer.** Dir3 protects the desktop, the documents and the pictures of everybody who uses the computer, also of somebody who signs in later for the first time. So it keeps copies of their files too. Nobody can bring back a file they are not allowed to read, except somebody with administrator rights, the Dir3 password or the recovery code. Everybody who is signed in sees an alarm: the name of the program, who started it, and those damaged files they are allowed to read. The e-mail address is shown in full to the person who gave it, and to whoever has administrator rights or the Dir3 password. The others see its first letter and what comes after the @.

**Your e-mail address.** Dir3 asks for it once for each computer, at the first start. We use it for one thing: a letter when there is a new version of Dir3, or a new trick of ransomware that you can do something about, at most two a month. Dir3 hands the address to Hostinger, the company that sends the letters, and sends nothing else with it. Hostinger sees your internet address when that happens, as every website does. Hostinger keeps it for us, together with the day and the language of the letters. The first letter asks you to confirm with a button. If you do not press it, no other letter follows, and Dir3 works all the same. Every letter has a link to unsubscribe. Hostinger shows the maker of Dir3 whether a letter was opened and which link in it was pressed. The address is given to nobody else.

On your computer the address stands in the settings of Dir3, in the closed folder named above. There you can put another one in its place, but you cannot leave the field empty. A new address does not take the old one off the list: use the link in one of the letters for that, or write to us. When you remove Dir3, you choose whether the saved copies stay. If they stay, the settings and the address stay with them. If you have them deleted, all of this stays for seven more days, then Windows deletes the folder. Copies that you had moved to another disk are not in that folder and stay; the setup names the place. With the Dir3 password or the recovery code you can have everything deleted at once. Two small things stay: the log of the setup in `C:\Windows\Logs\Dir3`, and the folder `%LOCALAPPDATA%\Dir3` of a person who was not signed in during the removal. If you want the address deleted at Hostinger as well, write to [info@dir3.app](mailto:info@dir3.app). The protection does not depend on the address: it begins with the installation.

**The connection that is on from the start.** Once a day Dir3 asks GitHub for the newest version. If GitHub cannot be reached, it tries again after three hours. If there is a newer version, Dir3 downloads it from GitHub, checks our signature on it, and installs it when nobody is using the computer, or after some days while somebody works. The requests say nothing about you or your computer. GitHub sees your internet address, as with every website, and counts how often the files are read. Nobody but GitHub sees the addresses. From this count the maker of Dir3 can tell roughly how many installations there are. In the settings you can choose that Dir3 only tells you about new versions, or never asks.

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

Clarity does not run on the page for people whose files were just encrypted. It does not run on the page with the ten questions either, so your answers there are sent to nobody, and not on the pages for [the free consultation](https://dir3.app/consult/) and for [our services](https://dir3.app/services/). It does not run when the time zone of your computer belongs to the European Union, Iceland, Liechtenstein, Norway, Switzerland or the United Kingdom. It does not run when your browser asks not to be tracked, or when you have [switched it off](https://dir3.app/numbers/#out) together with the counting. The program Dir3 has nothing to do with Clarity and sends nothing there.

Google also shows the maker of Dir3 which searches this website appeared in, how often and in which countries, and GitHub shows how often the project page was opened. These are totals as well.

**The number of downloads** on the first page comes from GitHub. Your browser asks GitHub for it when the page opens, and again every five minutes while you look at it. GitHub sees your internet address, as it does for the page itself.

**News by e-mail.** Nothing is sent before you type your address and press the button. Then your browser hands the address to Hostinger, the company that sends the letters. Hostinger sees your internet address then. Hostinger keeps it for us, together with the day you signed up and the language of the letters. You get one letter with a button, and you are on the list only after you have pressed it. Hostinger shows the maker of Dir3 whether a letter was opened and which link in it was pressed. The address is used for these letters only and is given to nobody else. Every letter has a link to unsubscribe. If you want your address deleted, write to [info@dir3.app](mailto:info@dir3.app). More about this: [Hostinger’s privacy policy](https://www.hostinger.com/legal/privacy-policy).

**When you ask for a free consultation or an offer.** The form on our website sends nothing and keeps nothing. On your own computer or phone it turns what you fill in into an e-mail, and you see the whole text. You send it yourself, from your own mailbox, to [info@dir3.app](mailto:info@dir3.app). If you press “Open it in Gmail”, your browser hands the text to Google, which opens it in your mailbox there. Only your name is asked for. The phone number, the country, the subject, the day and your own words are up to you. If you do not want to use the form, write to that address directly.

We use what you write for one thing: to answer you and to prepare the talk or the offer. We may do that because you asked us to. You do not get on any list of letters through this, and nobody else gets what you wrote. Your e-mail stays in our mailbox, which the company Hostinger runs, until the matter is settled or you ask us to delete it. It may be stored outside your country. You may ask at any time what we have from you, or have it corrected or deleted: one line to [info@dir3.app](mailto:info@dir3.app) is enough.

**When you order work from us.** Through the connection that you open, we see what is on your screen, and that can be data of your customers. We use it only for this work and pass it on to nobody. If a file has to be copied out, the offer says which one, where it goes and when it is deleted. We keep the offer, your yes, the report and the invoice for as long as the law asks, also when you have the rest deleted.

## Who is responsible

Dir3 is made by one person, who publishes under the GitHub account [hamzanabulse](https://github.com/hamzanabulse). You reach the maker at [info@dir3.app](mailto:info@dir3.app), or through an issue or a private report on GitHub.

## When you write

Everybody can read what you write in an issue on GitHub. Take out names, addresses and phone numbers first, from pictures too. A private report of a security hole is kept at GitHub. Apart from GitHub, only you and the maker of Dir3 can read it. What you send is used only to answer you and to repair faults.

**A letter to [info@dir3.app](mailto:info@dir3.app)** lies in a mailbox at Hostinger, the company that runs the mail service. The maker of Dir3 reads it and uses it only to answer you, to do work that you have ordered, and to repair faults. It is deleted when you ask for that. Only the papers of an order are kept longer, as described above under “When you order work from us”. Please send no passwords and no papers of other people.

A report stays on GitHub until it is deleted. You can change or delete your own words there at any time. If you want a whole report removed, say so in it, and it will be deleted.

## Donations

If you send something through Binance Pay, Binance shows the maker of Dir3 your nickname there and the amount. They are not used for anything.


## Changes

If something here changes, it is noted below. A change in the program is also in the [list of changes](CHANGELOG.md) of the version that brings it.

2 January 2027: the form for a free consultation or an offer sends nothing any more. It puts an e-mail together, and you send it from your own mailbox, as described above under “When you ask for a free consultation or an offer”. Before that, it handed your words to Hostinger Reach, a service of the company that runs our mailbox.

30 December 2026: the website has a form for a free consultation or an offer. What happens to your data when you order work from us is described above too.

29 December 2026, version 1.1.0: Dir3 asks for an e-mail address at the first start, and it downloads and installs new versions by itself.

28 December 2026: the website counts visits and presses on the download button, in the way described above under “How we count”. It also uses Microsoft Clarity, in the way described under “How the pages are used”.

27 December 2026, version 1.0.1: the website shows the number of downloads, and you can sign up for news by e-mail.
