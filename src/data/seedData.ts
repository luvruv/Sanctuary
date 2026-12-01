import { DiaryEntryItem, LetterItem, MemoryPinItem, StoryChapter } from '../types/universe';

export const STITCH_IMAGES = {
  heroSky:
    'https://lh3.googleusercontent.com/aida/ALJJyrC1rYuPbTsX1G7N4YkmdZGloc1thSyUNYfYykYUrEiH7PezjPo3YvnOqGraqrrHZ3PAMUfNMDso_aU5nVRUWX-ya8qqVMJzjMaZonYL7GjIJq-hqJgbJOexh9qS3Bss-MM2bDw0gk90qiTe_8U5z2DGnkVXx1ZzTng9LAoWkdT0hZwXd6d1Q6ierHbstsdUOWTSgE1UKblOxBoFTLw9L_timSdQVIT00HNl6-yW96K_0i8bpGz12ADtarp2',
  ch1Profile:
    'https://lh3.googleusercontent.com/aida/ALJJyrBuBw1rQC65YejdufdNZ_XCbipmJgy2V-PFPtFXzH0QBuwuzdDorovz-rqHNCmoW7tXCuv6yzVsfBSmdjBqgv7fGJjPXm7SDhHFqncsLBTZ0UWDV33iavJ-XTXaFZqn190MOZqhvM8K_VXl5CTjkUgHm7q1pS7JCOkHC4ggx1a-5N4W2GlvaDFLb7BVfmvNDUyDzcXn_ExuIe2twYdB7X_9TMhE00GAnI5J_mxFXVL_-ZTGOA1UAg3ap-M',
  ch2Kdrama:
    'https://lh3.googleusercontent.com/aida/ALJJyrAeOFUG7bQruoUlPVBg-5sOLrXGQJeUh-WrGKwxzgnFtDq89O9re01gX-kpsrkiFa7xfZZSFJXw1UFGWgdJ-K5sto3HpghCowAfoDxIIlXLRO9h8vyu2ZDmjIlVrJMQxSMgH2r9-zYvVHQvIxjJ1amN54y-rW7ZaemGAgHGlGD8C2MB3vAY1TmuHOjzQwuNLaGny8gLc-08G09su78aGfgXzwLlAqFPmPYEJ_6wlg8uMqrliwApxOd7Hg',
  ch7Silence:
    'https://lh3.googleusercontent.com/aida/ALJJyrAEpsx-v7cGuV1PcM330lnPEIBprkaeuFKzDEP7Ha_DecsOukzWaLU-exlVQzHa3ukpYqchKCkcoQbWLAsg0fb4Aor6eJSxgbAzfYQmZvc0pSLclidD4Sw4NNoW0pT6GD10OhMAVmNkXO1eWnhu3xc0x_w94KzRE-nkoCTw8IDvTr-ZhteNRPQ-H6_WnNNdSo4PI4GQRijESyl-PAWwxrIvW7FRchBFjfGRSrXTerJyN_2O-Fev9fpAyaha',
  ch10FinallyUs:
    'https://lh3.googleusercontent.com/aida/ALJJyrBUxJnCZ4xpd2YVtUD898Z7uLGak-S2WIe772J0kkcUnuDis9Cpoy4CmojymvXZflHH_1iiwDVytm7AIQkX3jgqopceLcHw5EAimePxMVNZ-bd39NOm623T2Jrrp2L1T18tc1iEbpxt70N4jMTro-jMlLMsA6qBlV-c3jVNttkwdvpoZ2UXxJLW1FgjgBfyQTN2v-ZWWSN6FO8xJe2OCbTcRZA9iT1IOEwVSwVCfFi9nKy9jmykqHUYwyFI7Ylc',
  polaroidRain:
    'https://lh3.googleusercontent.com/aida/ALJJyrBVBUcngRPcVeDdXnX1TCol_BkhXtN3P1nt5n-LP4oJJVd5QEhTSnHy5Vayb1ZYNouyyNXzzLyYeCxe_IxE1hbzSy1NmOBleSTyJiiW8k1Kh2hOLzgEgknh9dzEpV30Jq6VKtuVCKDj3ZPopWo6SmhA1pleIKozPVO9OyyANeLHe9VjhxTN3I50IhN2XyyyB1vZrdQWYzqne20-pcL1mPE7HuB5aQkaD_zjvU2ExT_1nafs8u8UnN0bTk_RyyM',
  polaroidStars:
    'https://lh3.googleusercontent.com/aida/ALJJyrAkLXDpgTYruIapDuh88CaLYluo6_5A4UrhefBzYeaZGbSgXPypZVfui3obn_tf1ocSa_Q1MUHHbc5N9_smta2zYFjcYxb9ik5oH93Wvl-r6uU1oILy6N5fkkOz1ddxP-NYtylpzxMbzMOKmgXWB1h0DIj9dsW1gX_YHybSQQYMsh4u6iWcH5zPSxm9cmcE_cpqyEs6mEV8QI5uoWWAsrmVU6m-4UQQ7nXEPa_yVU6IQr23sg5PIzjVUuaE6Fqd',
  polaroidNotes:
    'https://lh3.googleusercontent.com/aida/ALJJyrA4Zc9N6JebiA3cbqp7l36Fzn6lYaXo5iH_C5cN8K6zHTFH-Y26gk34z_IG4sarAKRMM3HvrBOvugnX8q9bQfQLS_QZAJqINpmmpysG0ckOnruawAVNNPm-Zc3mZr3TdI_1ptLsAMCKmaM6T6R0I_QepyGqpUipGr_sBtTQnfDndImHGEsSmz1TXcHUhK31g6TjNVXzAUFtH-L7QGfCdcuD47QHbfXtTmc4GbugUqA5eiRPztwsQng67YVr6YFL',
};

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    number: 1,
    badge: 'CHAPTER 1',
    kicker: 'Instagram Group Chat',
    title: 'The Profile Picture',
    summary:
      "Dhruv noticed Addy's profile picture on an Instagram group chat. He liked it and started talking to her in the group.",
    fullMemory:
      "It started with a single glance at a tiny circle on an Instagram group chat. Something about Addy's profile picture made Dhruv pause, smile, and find a reason to reply in the group. Neither of them knew that one casual message would quietly rewrite both of their worlds.",
    icon: 'auto_stories',
    imageUrl: STITCH_IMAGES.ch1Profile,
    imageAlt: 'Glowing phone notification by a starry window',
    featured: true,
    badgeTone: 'primary',
  },
  {
    number: 2,
    badge: 'CHAPTER 2',
    kicker: 'Shared Reels & Late Nights',
    title: 'Two K-drama Fans',
    summary:
      'They discovered that both loved K-dramas. They started becoming friends, sharing funny reels and talking regularly.',
    fullMemory:
      'A shared love for K-dramas turned strangers into favourite notifications. Soon, funny reels, favourite OSTs, and effortless conversations became part of every single day.',
    icon: 'movie_filter',
    imageUrl: STITCH_IMAGES.ch2Kdrama,
    imageAlt: 'Two warm cups of tea and fairy lights on a rainy evening',
    featured: true,
    badgeTone: 'secondary',
  },
  {
    number: 3,
    badge: 'CHAPTER 3',
    kicker: 'Closer Every Day',
    title: 'Telegram',
    summary:
      "They met again in Addy's Telegram group. Dhruv helped her, and their friendship became closer.",
    fullMemory:
      "Crossing paths again in Addy's Telegram group felt like a little nudge from fate. Dhruv stepped in to help her, and what was already a warm friendship grew deeper and gentler.",
    icon: 'send',
    badgeTone: 'primary',
  },
  {
    number: 4,
    badge: 'CHAPTER 4',
    kicker: 'Unspoken Care',
    title: "Something I Couldn't Hide",
    summary:
      'Without realizing it, Dhruv had fallen for Addy. Their common friend Unit noticed his affection and care.',
    fullMemory:
      'Even before Dhruv admitted it to himself, the way he cared for Addy gave him away. Their common friend Unit noticed the warmth in every word and gesture.',
    icon: 'favorite',
    badgeTone: 'primary',
  },
  {
    number: 5,
    badge: 'CHAPTER 5',
    kicker: 'A Quiet Nudge',
    title: 'Unit Knew',
    summary:
      "Unit privately asked Dhruv about his feelings. Dhruv couldn't answer. Unit told Addy that Dhruv liked her, making her start noticing him differently.",
    fullMemory:
      'When Unit asked Dhruv directly, words failed himâ€”because some feelings are too big to say out loud. When Unit told Addy, she began looking at Dhruv in a whole new light.',
    icon: 'visibility',
    badgeTone: 'secondary',
  },
  {
    number: 6,
    badge: 'CHAPTER 6',
    kicker: 'Held in Silence',
    title: 'Two Hearts, One Secret',
    summary: 'After about a month, both liked each other, but neither confessed.',
    fullMemory:
      'For a whole month, two hearts carried the exact same secretâ€”hoping, wondering, and waiting for the other to say it first.',
    icon: 'hourglass_top',
    badgeTone: 'tertiary',
  },
  {
    number: 7,
    badge: 'CHAPTER 7',
    kicker: 'Quiet Days',
    title: 'The Silence',
    summary:
      'Frustrated, Addy cleared their direct messages and became distant. Dhruv was hurt. They stopped talking for a few days.',
    fullMemory:
      'Unspoken feelings can grow heavy. Frustrated, Addy cleared their direct messages and pulled away, leaving Dhruv hurt and quiet. Those few days of silence felt endless to both of them.',
    icon: 'rainy',
    imageUrl: STITCH_IMAGES.ch7Silence,
    imageAlt: 'Rain droplets on a quiet windowpane at dusk',
    featured: true,
    badgeTone: 'secondary',
  },
  {
    number: 8,
    badge: 'CHAPTER 8',
    kicker: 'Finding Our Way Back',
    title: 'A Simple Hello',
    summary: 'Dhruv texted her again. They talked, apologized and embraced each other.',
    fullMemory:
      "Distance couldn't win. Dhruv reached out with a simple hello. They talked honestly, apologized, and held onto each other tighter than before.",
    icon: 'chat_bubble',
    badgeTone: 'primary',
  },
  {
    number: 9,
    badge: 'CHAPTER 9',
    kicker: 'Crystal Clear',
    title: 'One Day of Missing You',
    summary: 'Addy disappeared for a day because of her exams.',
    fullMemory:
      'Just one day apart for exams was all it took for both of them to realize how deeply they missed having each other nearby.',
    icon: 'menu_book',
    badgeTone: 'secondary',
  },
  {
    number: 10,
    badge: 'CHAPTER 10 â€” FINALLY, US',
    kicker: 'Forever Chapter',
    title: 'And somehow, after all those little moments, we became US.',
    summary:
      'After her exams, Addy returned. They told each other how much they had missed one another, embraced, kissed, and finally became a couple.',
    fullMemory:
      'When Addy returned after her exams, there was nothing left to hide. They confessed how much they had missed each other, held one another close, shared their first kiss, and began the chapter that never ends.',
    icon: 'favorite',
    imageUrl: STITCH_IMAGES.ch10FinallyUs,
    imageAlt: 'Romantic starlit hilltop embrace surrounded by golden fireflies',
    finale: true,
    badgeTone: 'primary',
  },
];


export const SEED_LETTERS: LetterItem[] = [];

export const SEED_DIARY_ENTRIES: DiaryEntryItem[] = [];

export const SEED_MEMORIES: MemoryPinItem[] = [];
