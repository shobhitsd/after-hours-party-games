export default {
 id: 'social_media_word',
 title: 'Name a social media or internet word',
 icon: '📱',
 note: 'Platforms, actions, slang, algorithms or web terms.',
 common: `Post|Like|Share|Comment|Follow|Follower|Subscribe|Subscriber|Profile|Bio|Username|Handle|Password|
  Login|Hashtag|Tag|Mention|DM|Direct message|Inbox|Notification|Feed|Timeline|Story|Reel|Shorts|Video|
  Live|Stream|Viral|Trending|Meme|Emoji|GIF|Selfie|Filter|Block|Unfollow|Mute|Report|Upload|Download|
  Link|URL|Website|Browser|Search|Google|Instagram|YouTube|Facebook|Twitter|WhatsApp|Snapchat|TikTok|
  LinkedIn|Reddit`,
 uncommon: `Influencer|Creator|Content creator|Vlogger|Youtuber|Streamer|Podcast|Algorithm|Reach|Impressions|
  Engagement|Views|Watch time|Clickbait|Thumbnail|Caption|Alt text|Pinned post|Highlight|Archive|Close friends|
  Blue tick|Verified|Verification|Bot|Spam|Troll|Catfish|Ghosting|Cancel culture|Cancelled|Ratio|Clout|
  Flex|Cringe|FOMO|JOMO|TBH|AMA|TLDR|NSFW|POV|GRWM|OOTD|FYP|Explore page|For You page|Home page|Thread|
  Retweet|Repost|Quote tweet|Pin|Save|Bookmark|React|Sticker|Avatar|Display picture|DP|Cover photo|Banner|
  Status|Broadcast|Channel|Group chat|Community|Forum|Blog|Wiki|Cookie|Cache|Wi-Fi|Router|Server`,
 rare: `Doxxing|Swatting|Astroturfing|Brigading|Shadowban|Demonetisation|AdSense|Sponsorship|Brand deal|
  Affiliate link|Promo code|Patreon|OnlyFans|Discord|Twitch|Pinterest|Tumblr|Threads|Bluesky|Mastodon|
  Telegram|Signal|Quora|Stack Overflow|GitHub|Substack|Medium|WordPress|Blogger|Vimeo|Dailymotion|
  Duet|Stitch|Remix|Collab|Shoutout|Giveaway|Sub4sub|Follow for follow|Lurker|Stan|Fandom|Ship|Shipping|
  Main character|NPC|Brainrot|Doomscrolling|Rage bait|Engagement farming|Shitpost|Deepfake|AI slop|Copypasta|
  Rickroll|Easter egg|Captcha|Two-factor|2FA|Phishing|Malware|Ransomware|VPN|Incognito|Dark web|IP address|
  Domain|DNS|HTTP|HTTPS|HTML|CSS|API|Cloud|Bandwidth|Latency|Ping|Buffering`,
 deep: `Microblogging|Fediverse|ActivityPub|RSS|Trackback|Pingback|Permalink|Slug|SEO|SEM|SMO|CTR|CPM|CPC|
  Bounce rate|Conversion|Funnel|Landing page|Paywall|Freemium|Dark pattern|Echo chamber|Filter bubble|
  Attention economy|Surveillance capitalism|Dead internet theory|Sockpuppet|Meatpuppet|Shill|Trolling|
  Flaming|Flame war|Godwin's law|Poe's law|Streisand effect|Sealioning|Concern trolling|Gish gallop|
  Whataboutism|Virtue signalling|Performative|Simp|Incel|Normie|Edgelord|Boomer|Zoomer|Touch grass|
  Chronically online|Parasocial|Subtweet|Vaguebooking|Finsta|Rinsta|Spam account|Burner account|
  Alt account|Crosspost|Karma|Upvote|Downvote|Cake day|Op|Original poster|Mod|Moderator|Admin|Sysadmin|
  Netiquette|Copyleft|Creative Commons|Open source|Torrent|Seed|Leech|Peer-to-peer|P2P|Web3|Metaverse|NFT`,
 aliases: {
  'Likes': 'Like', 'Shares': 'Share', 'Comments': 'Comment', 'Followers': 'Follower', 'Following': 'Follow',
  'Subscribers': 'Subscriber', 'Subscriptions': 'Subscribe', 'Un-follow': 'Unfollow', 'Direct messages': 'DM',
  'DMs': 'DM', 'Messages': 'DM', 'Private message': 'DM', 'PM': 'DM', 'Hashtags': 'Hashtag', 'Hash tag': 'Hashtag',
  'At': 'Mention', 'Profile picture': 'DP', 'PFP': 'DP', 'Profile pic': 'DP', 'Display pic': 'DP',
  'Stories': 'Story', 'Reels': 'Reel', 'Youtube Shorts': 'Shorts', 'Livestream': 'Live', 'Live stream': 'Live',
  'Memes': 'Meme', 'Emojis': 'Emoji', 'JIF': 'GIF', 'Verified badge': 'Blue tick', 'Checkmark': 'Blue tick',
  'Blue check': 'Blue tick', 'Shadow ban': 'Shadowban', 'Shadow-ban': 'Shadowban', 'Demonetization': 'Demonetisation',
  'Doom scrolling': 'Doomscrolling', 'Ragebait': 'Rage bait', 'Shitposting': 'Shitpost', 'Deep fake': 'Deepfake',
  'Rick roll': 'Rickroll', 'Two factor authentication': '2FA', 'Two-factor authentication': '2FA',
  'Wifi': 'Wi-Fi', 'Log in': 'Login', 'Sign in': 'Login', 'Sign up': 'Login', 'Web site': 'Website',
  'Webpage': 'Website', 'Link in bio': 'Bio', 'Ask me anything': 'AMA', 'Too long didn\'t read': 'TLDR',
  'Point of view': 'POV', 'Get ready with me': 'GRWM', 'Outfit of the day': 'OOTD', 'To be honest': 'TBH',
  'Fear of missing out': 'FOMO', 'Joy of missing out': 'JOMO', 'F4F': 'Follow for follow',
  'You Tuber': 'Youtuber', 'Content': 'Content creator', 'Insta': 'Instagram', 'FB': 'Facebook',
  'YT': 'YouTube', 'WA': 'WhatsApp', 'Snap': 'Snapchat', 'Blue Sky': 'Bluesky', 'StackOverflow': 'Stack Overflow',
  'Web address': 'URL', 'Hyperlink': 'Link', 'User name': 'Username', 'Passcode': 'Password',
  'Notifications': 'Notification', 'Notif': 'Notification', 'Notifs': 'Notification',
  'Search engine': 'Google', 'Virtual private network': 'VPN', 'Incognito mode': 'Incognito', 'Private mode': 'Incognito',
  'Fake profile': 'Catfish', 'Fake account': 'Burner account', 'Alt': 'Alt account', 'Trolls': 'Troll',
  'Bots': 'Bot', 'Influencers': 'Influencer', 'Viral video': 'Viral', 'Trend': 'Trending',
  'Quote': 'Quote tweet', 'RT': 'Retweet', 'Bookmarking': 'Bookmark', 'Pinning': 'Pinned post',
  'Cross-post': 'Crosspost', 'ReCAPTCHA': 'Captcha', 'Virtue signaling': 'Virtue signalling', 'X': 'Twitter'
 }
};
