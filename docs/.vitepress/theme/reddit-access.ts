export const ACCESS = {
  none: 'No key yet',
  registered: 'A key, and the app is registered',
  unregistered: 'A key, but not registered',
  anonymous: 'No key, I read .json or RSS links'
} as const
export const GOALS = {
  bot: 'A bot or tool for a subreddit',
  show: 'Show posts on a website',
  research: 'Research at a university',
  product: 'A product, a company or AI',
  memes: 'Random memes'
} as const
export type Access = keyof typeof ACCESS
export type Goal = keyof typeof GOALS

const DAY = 86_400_000
const REMOVAL = Date.UTC(2027, 0, 12)
const MARCH = Date.UTC(2027, 2, 1)
const APRIL = Date.UTC(2027, 3, 1)

const left = (until: number, now: number) => {
  const days = Math.ceil((until - now) / DAY)
  return days === 1 ? '1 day left' : `${days} days left`
}

/** What the visitor's present access is worth today. Reddit has named March, but no day in it. */
export function status(access: Access, now = Date.now()): { title: string; text: string } {
  if (access === 'anonymous') return { title: 'Closed already', text: 'Reddit blocks requests without a login, and RSS support ended on 13 November 2026.' }
  if (access === 'none') return { title: 'You can no longer ask for a key', text: 'Reddit has not taken new requests for public API access since 31 October 2026.' }
  if (now >= APRIL) return { title: 'Over', text: 'Reddit set March 2027 as the end of public API access.' }
  if (access === 'unregistered')
    return now < REMOVAL
      ? { title: `Register before 12 January 2027, ${left(REMOVAL, now)}`, text: 'From that day Reddit removes access for apps that are not registered and did not answer its messages. Registering only buys time until March.' }
      : { title: 'Your access can end any day', text: 'Since 12 January 2027 Reddit has been removing access for apps that are not registered.' }
  return now < MARCH
    ? { title: `Works until March 2027, at least ${left(MARCH, now)}`, text: 'Reddit has not named the exact day. Move before 1 March to be safe.' }
    : { title: 'Your access can end any day', text: 'Reddit set March 2027 as the end, without naming the day.' }
}

export function next(goal: Goal): { text: string; link?: [string, string] } {
  return {
    bot: { text: "Build it on Devvit, Reddit's own platform. Reddit hosts the app, and it needs no API key. It is written in TypeScript or JavaScript, so a Python bot has to be rewritten.", link: ['Devvit documentation', 'https://developers.reddit.com/docs/'] },
    show: { text: 'For single posts, use the Embed option under Share on Reddit. It needs no key. For a list that updates by itself, you need an agreement with Reddit.', link: ["Reddit's overview of its tools", 'https://support.reddithelp.com/hc/en-us/articles/14945211791892-Developer-Platform-Accessing-Reddit-Data'] },
    research: { text: 'Apply to Reddit for Researchers. It is a program of its own for academic work that is not commercial.', link: ['Reddit for Researchers', 'https://support.reddithelp.com/hc/en-us/articles/49381918834964-Reddit-for-Researchers-Program'] },
    product: { text: 'You need a written agreement with Reddit, also if the product is free. Reddit has no public price list for it.', link: ["Reddit's rules for builders", 'https://support.reddithelp.com/hc/en-us/articles/42728983564564-Responsible-Builder-Policy'] },
    memes: { text: 'You do not need Reddit for that. random-memes reads Lemmy communities, without a key or an account.', link: ['Install random-memes', '/usage'] }
  }[goal] as { text: string; link?: [string, string] }
}
