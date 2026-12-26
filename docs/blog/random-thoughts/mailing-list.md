---
title: '"Get me off Your Fucking Mailing List"'
---

# "Get me off Your Fucking Mailing List"

In 2005, David Mazières and Eddie Kohler wrote a paper called "Get me off Your Fucking Mailing List." The text is that sentence, over and over, with figures that also say it. They wrote it as a reply to a conference that kept spamming them. In 2014 it was forwarded to the *International Journal of Advanced Computer Technology* in response to that journal's own spam, and the journal [accepted it](https://en.wikipedia.org/wiki/International_Journal_of_Advanced_Computer_Technology), with a reviewer rating of "excellent" and a request for a $150 fee.

## The problem

Most of the unsolicited calls for papers I get end up in the Junk folder of my university Outlook account. Outlook also sends legitimate messages there often enough that I check the folder every day. I used to read through the subject lines one by one to find the emails I needed.

Blocking a sender in Outlook moves their messages to Junk. I wanted to keep them out of that folder too.

Last year I built a Power Automate flow that deleted messages from domains on a blocklist. I still had to maintain the list myself. Whenever a new sender showed up, I had to open the email, decide whether it was junk, and copy the domain into the list.

My university enables Copilot in Outlook but blocks ChatGPT's OAuth connection to my school email. I wanted to automate the review without giving an agent direct access to my mailbox.

I now use a [dot](https://openai.com/index/introducing-dots/), one of OpenAI's always-on agents, to review messages the flow can't classify and update the blocklist. Power Automate handles everything inside Outlook. The two exchange JSON through GitHub issues.

Once a domain is on the list, the flow moves subsequent messages from it to Deleted Items. I still check Junk like a second inbox, but I have fewer messages to sort through.

## How it works

I chose GitHub because I can use Power Automate's Outlook, RSS, and GitHub connectors at no extra cost. The generic HTTP action I'd use to call an API requires a premium plan. I use GitHub releases to publish the blocklist and issues to queue messages for review.

### Fetching the blocklist

![The top of the Power Automate flow: trigger on new email, read the RSS feed, compose, initialize a variable, convert HTML to text.](./figures/mailing-list-flow.png)

A Power Automate flow runs on every new email that lands in Junk. The first thing it does is fetch the blocklist.

I publish the blocklist in a GitHub release. Power Automate's built-in RSS action reads the repository's Atom feed at <code style="overflow-wrap:anywhere">https://github.com/&lt;owner&gt;/&lt;repo&gt;/releases.atom</code>. A Compose step extracts the blocked domains from the feed items. This gives me a version history, and the dot can update the list by publishing a new release.

The flow also converts the email body from HTML to plain text, so the rules below can match against it.

### Three branches

![The branching logic: domain on the blocklist, then sender rules, then pending review.](./figures/mailing-list-branches.png)

1. **The sender's domain is on the blocklist.** The flow marks the email as read, moves it to Deleted Items, and opens a GitHub issue tagged "Junk confirmed by fuckofflist."
2. **The email matches a sender rule.** The flow takes the same actions and tags the issue "Junk confirmed by rules."
3. **Neither check matches.** The flow leaves the email in Junk and opens an issue tagged "pending review" for the dot.

The rules look for phrases like "submit your research," "publication opportunity," and "scopus" in the lowercased text, as well as 征稿 (call for papers) and 邀请 (invitation). They also check whether the subject starts with "For Your Article" or the sender matches one of a few names I've seen repeatedly.

Some training companies and conference organizers change domains frequently but reuse the same email template. A phrase from that template can catch a message the first time it arrives from a new domain.

<!-- ![Part of the sender rules: lowercase text contains phrases like "submit your research," "publication opportunity," "scopus," 征稿 and 邀请, plus subject and sender matches.](./figures/mailing-list-sender-rules.png) -->

### The dot reviews

The dot has its own GitHub account. Only the dot and I have access to the private repository. For each message that needs review, Power Automate puts the folder, review status, Outlook message ID, sender, subject, and an excerpt of the body in the issue as JSON.

![A pending-review issue after the dot has resolved it. The title carries the verdict; the body is the JSON that Power Automate posted.](./figures/mailing-list-review-issue.png)

The dot reads the issue and decides whether the email is junk. It writes the verdict into the issue title, `[resolved][junk][list:added]` or `[resolved][not-junk][list:no]`, and closes the issue. If the email is junk and the domain is eligible for blocking, the dot adds it to the blocklist. The first branch then catches future messages from that domain.

Many of the solicitations I get come from disposable domains, so I usually block the whole domain. That would be a problem for shared domains, where blocking one sender could also block mail I need. I keep an allowlist that covers common providers like Gmail and Outlook, large companies, and all .edu and .gov domains.

### Power Automate deletes

The dot can't delete anything itself. Instead, it opens a second issue containing a one-line command, the message ID plus `"action":"delete_mail"`, and assigns that issue to me.

![The delete command the dot sends back: a message ID and a single action.](./figures/mailing-list-delete-issue.png)

A second Power Automate flow picks up the assignment, parses the JSON, checks that the action is `delete_mail`, and deletes the email with that message ID.

![The second flow: parse the JSON, check the action, mark the email as read, delete it.](./figures/mailing-list-delete-flow.png)

### The log

![The issue list. Each title records which branch handled the email and what the verdict was.](./figures/mailing-list-issues.png)

Each message has a GitHub issue, so I can look up which branch handled it and check the recorded verdict. If a message was deleted by mistake, I can recover it from Deleted Items.

## Numbers so far

I first tested the dot version on October 6, 2026. The first real email came through on the evening of October 10. By noon on December 23, the flow had logged **214 emails** in Outlook's Junk folder, excluding test runs and duplicate delete commands.

Of those, **123 were confirmed junk** and **69 were marked as legitimate**. The log had no clear final verdict for the remaining **22**.

The flow identified **94 of the 123** confirmed junk emails without sending them to the dot for review.

- **87** matched a domain on the blocklist (`fuckofflist`).
- **7** matched a keyword rule (`rules`).
- **29** were classified as junk through the dot's review process. This count includes my corrections.

<a :href="require('./figures/mailing-list-breakdown.png')" aria-label="Open the junk email chart at full size" style="display:block; cursor:zoom-in">
  <img src="./figures/mailing-list-breakdown.png" alt="Breakdown of confirmed junk email by category" width="740" height="740" style="display:block; height:auto">
</a>

Journal and conference solicitations accounted for **61 of the 123** confirmed junk emails, just under half. AI and tech newsletters were the largest single category, with 42 messages.

## Why I like this setup

I considered giving an agent a browser session logged into Outlook. That would let it open other messages, send replies, and follow links while reading emails from senders I don't trust.

With Power Automate, I decide in advance what each flow can do. The dot sees only the fields I send to GitHub. It can request deletion by Outlook message ID, but it has no way to look up IDs for other messages in my mailbox. The flow checks for a well-formed `delete_mail` command in the private repository before acting.

The dot can still misclassify an email. If it blocks the wrong domain, the mistake can affect later messages too. I can check the issue history, remove the domain from the blocklist, and recover the messages from Deleted Items.

## Nothing to host

Power Automate runs in Microsoft's cloud under my school account. GitHub holds the blocklist, the review queue, and the log. The dot runs on OpenAI's computers. My laptop can be off, and there is no server for me to keep alive.
