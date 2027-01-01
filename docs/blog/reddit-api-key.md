---
title: "Reddit API Key: No New Ones, and What to Use Instead"
titleTemplate: false
description: "You can't get a new Reddit API key since 31 October 2026. What to use instead, and how to keep an existing key working until access ends in March 2027."
date: 2026-11-28
updated: 2027-01-01
faq:
  - q: "How do I get a Reddit API key?"
    a: "You can't any more. Reddit stopped taking requests for public API access on 31 October 2026. Apps for Reddit itself are built on Devvit, which needs no key, and researchers apply to a separate program."
  - q: "Does my old Reddit API key still work?"
    a: "Yes, if the app is registered with Reddit, until public access ends in March 2027. Apps that are not registered start to lose access on 12 January 2027."
  - q: "Where do I find my client ID and secret?"
    a: "At reddit.com/prefs/apps, signed in with the account that made the app. The ID is the short text under the app's name, and the secret is shown when you open the app."
  - q: "What is the Reddit API rate limit?"
    a: "100 requests per minute for each OAuth client, averaged over 10 minutes, according to Reddit's Data API Wiki."
  - q: "Is there a meme API that needs no key?"
    a: "Yes. The random-memes package reads Lemmy communities, which need no key or account. You get the image, caption, community and link of a random meme."
---

# Reddit API keys: what still works and what replaces them

<p class="post-meta">Halit Sever · 28 November 2026 · Updated 1 January 2027</p>

Older guides send you to reddit.com/prefs/apps to create an app and copy its ID. That no longer gets you in. Reddit took the last requests for public API access on [31 October 2026](https://data365.co/news/reddit-data-api-shutdown-bounty-deadline), and the keys that exist stop working [by March 2027](https://techcrunch.com/2026/09/30/reddit-is-killing-rss-feeds-ending-public-api-access-because-of-ai-bots/).

## If you don't have a key

| You want | Use | Key needed |
| --- | --- | --- |
| A bot or mod tool | [Devvit](https://developers.reddit.com/docs/) | No |
| A post on your website | Reddit's Embed option | No |
| Academic research | [Reddit for Researchers](https://support.reddithelp.com/hc/en-us/articles/49381918834964-Reddit-for-Researchers-Program) | By application |
| Data for a product | A contract with Reddit | By contract |
| Memes, links, discussions | [Lemmy](/blog/lemmy-api) | No |

Don't buy a key or use somebody else's. Reddit's [Responsible Builder Policy](https://support.reddithelp.com/hc/en-us/articles/42728983564564-Responsible-Builder-Policy) forbids hiding who you are or why you read its data, and the key ends in March like all others.

## If you have a key

1. **Register the app before 12 January 2027.** From then on Reddit removes access for apps that are not registered and did not answer its messages. Check the messages and the e-mail address of the Reddit account that owns the app.
2. **Plan the move now.** Registering only gets you to March, and Reddit hasn't named the day. [See how many days you have](/blog/is-reddit-api-free).
3. **Save your own data.** Settings and logs of a bot are yours. For posts and comments the rule below applies.

Devvit apps are written in TypeScript or JavaScript and run on Reddit's servers. A Python bot built with PRAW has to be rewritten.

## Until then: three rules for each request

These come from Reddit's [Data API Wiki](https://support.reddithelp.com/hc/en-us/articles/16160319875092-Reddit-Data-API-Wiki), and apps that break them get throttled or blocked.

**Send an OAuth token.** What people call the API key is a client ID and a secret. Your app exchanges them for a token and sends that with every request.

**Say who you are.** The User-Agent has to look like this:

```txt
<platform>:<app ID>:<version string> (by /u/<reddit username>)
```

Reddit's example is `android:com.example.myredditapp:v1.2.3 (by /u/kemitche)`. Standard ones such as `Python/urllib` are slowed down a lot.

**Stay under 100 requests per minute**, averaged over ten minutes. The answers carry `X-Ratelimit-Remaining` and `X-Ratelimit-Reset`, so your code can wait in time.

Also delete what users delete on Reddit, with title, text and links. The wiki recommends not keeping user data longer than 48 hours.

## If you only want memes

random-memes used to read Reddit as well. Its `random()` now reads three [Lemmy](https://join-lemmy.org) communities, without a key, an account or an approval:

```javascript
const { random } = require("random-memes");

const { image, caption, category, permalink } = await random();
```

The [random meme page](/random-meme/) shows the result live.

## FAQ

<Faq />

## Related

- [Is the Reddit API free?](/blog/is-reddit-api-free): your deadline and the costs
- [Lemmy API in JavaScript](/blog/lemmy-api): fetching posts with no key
- [Reddit alternatives](/blog/reddit-alternatives): communities and APIs outside Reddit
- [reddit() (deprecated)](/reddit): why the package moved away from Reddit
