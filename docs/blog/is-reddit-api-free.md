---
title: "Is the Reddit API Free? It Closes in March 2027"
titleTemplate: false
description: "The Reddit API is free only for apps that already have access, and that ends in March 2027. See your own deadline, what commercial use cost, and what is left."
date: 2026-11-28
updated: 2027-01-01
faq:
  - q: "Is the Reddit API free?"
    a: "For apps that already have access and are not commercial, yes, up to 100 requests per minute. New apps can't get in any more, and Reddit ends public access for everyone in March 2027."
  - q: "How much does the Reddit API cost?"
    a: "The last public price is from July 2023: $0.24 per 1,000 calls for apps above the free limits. Reddit has no current price list. Companies agree on a price with Reddit in writing."
  - q: "What happens on 12 January 2027?"
    a: "Reddit starts to remove access for apps that are not registered and did not answer its messages. Registered apps go on until March."
  - q: "Why do I get HTTP 403 from Reddit's JSON links?"
    a: "Reddit blocks requests that come without a login or OAuth token. Another User-Agent doesn't change that."
  - q: "Can I train an AI model on Reddit data?"
    a: "Not without written approval from Reddit. Its Responsible Builder Policy names AI training explicitly."
---

# Is the Reddit API free, and for how long?

<p class="post-meta">Halit Sever · 28 November 2026 · Updated 1 January 2027</p>

Only for those who are already in, and not for long. Reddit stopped taking new requests on 31 October 2026 and will close public access to its API in March 2027. What that means for you depends on what you have today:

<RedditAccess />

## The dates

| Date | What happens |
| --- | --- |
| 31 October 2026 | No new requests for API access |
| 13 November 2026 | RSS feeds end |
| 12 January 2027 | Apps that are not registered lose access |
| March 2027 | Public access ends for everyone |

Reddit announced this on 30 September 2026. We took the dates from the reports by [TechCrunch](https://techcrunch.com/2026/09/30/reddit-is-killing-rss-feeds-ending-public-api-access-because-of-ai-bots/) and [Data365](https://data365.co/news/reddit-data-api-shutdown-bounty-deadline), a company that sells Reddit data itself. Reddit has not named a day in March. Its own [Data API Wiki](https://support.reddithelp.com/hc/en-us/articles/16160319875092-Reddit-Data-API-Wiki) did not mention the closing when we read it on 1 January 2027, so don't let that page reassure you.

## What was free

Apps that were approved and not commercial could send [100 requests per minute](https://support.reddithelp.com/hc/en-us/articles/16160319875092-Reddit-Data-API-Wiki) for each OAuth client, averaged over ten minutes. That still holds for them until access ends.

Free never meant open to everyone. Since November 2025, Reddit has had to approve each app first. Selling Reddit data or training AI with it has needed written approval all along.

## What the Reddit API costs

The [only public price](https://data365.co/blog/reddit-api-pricing) is from July 2023: $0.24 per 1,000 calls, for apps above the free limits. To get a feeling for it:

| Calls per month | At the 2023 price |
| --- | --- |
| 10,000 | $2.40 |
| 1 million | $240 |
| 50 million | $12,000 |

Don't plan with these numbers. Today Reddit makes a contract with each company and publishes no prices. Websites that sell "Reddit API" access for a fixed price are other companies. They are not run by Reddit, and [Reddit's rules](https://support.reddithelp.com/hc/en-us/articles/42728983564564-Responsible-Builder-Policy) forbid passing on its data without written approval.

## What is left

- **Devvit**, for everything that runs inside Reddit: bots, moderation tools, games. Reddit hosts the app.
- **Reddit for Researchers**, for academic work that is not commercial.
- **A contract with Reddit**, for companies and AI.
- **Another source**, if it doesn't have to be Reddit. Our list of [Reddit alternatives](/blog/reddit-alternatives) says which ones can be read without a key.

Reddit's [migration program](https://support.reddithelp.com/hc/en-us/articles/47822311698452-Reddit-Developer-Platform-App-Migration-Program-2026-Terms), which paid some developers $1,000 for moving an app to Devvit, ended on 31 December 2026.

## What we did

The random-memes package used to read subreddits through the public .json links. When Reddit began to answer them with 403, we moved to [Lemmy](https://join-lemmy.org), whose API is open and needs no key:

```javascript
const { random } = require("random-memes");

const meme = await random();
// { image, category, caption, permalink }
```

The old `reddit()` method is deprecated and will be removed in v5.

## FAQ

<Faq />

## Related

- [Reddit API key](/blog/reddit-api-key): what you can still do with the one you have
- [Building on Lemmy or Reddit: what a developer gets from each](/blog/lemmy-vs-reddit): what changes when you switch
- [Lemmy API in JavaScript](/blog/lemmy-api): fetching posts with no key
- [Random meme](/random-meme/): Lemmy memes, live in the browser
