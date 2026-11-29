// Reading plans. Night 1 of the sampler is the text from the design.
// Bible verses are placeholders until NLT permission from Tyndale is in place.

export type Night = {
  title: string;
  bigIdea: string;
  verse: string;
  verseRef: string;
  question: string;
  littleOnes: string;
  olderKids: string;
  prayer: string;
};

export type ReadingPlan = { id: string; unit: 'DAY' | 'WEEK'; nights: Night[] };

const placeholderNight = (n: number, unit: string): Night => ({
  title: `[${unit} ${n} TITLE]`,
  bigIdea: `[${unit} ${n} BIG IDEA]`,
  verse: '[TODAY’S BIBLE VERSE]',
  verseRef: '[REFERENCE]',
  question: `[${unit} ${n} DINNER QUESTION]`,
  littleOnes: '[QUESTION FOR LITTLE ONES]',
  olderKids: '[QUESTION FOR OLDER KIDS]',
  prayer: '[PRAYER]',
});

export const READINGS: Record<string, ReadingPlan> = {
  sampler: {
    id: 'sampler',
    unit: 'DAY',
    nights: [
      {
        title: 'A hand like Jesus',
        bigIdea: '“God’s dream is for me to be like Jesus.”',
        verse: '[TODAY’S BIBLE VERSE]',
        verseRef: 'Ephesians 5:1',
        question: 'If Jesus came to dinner tonight, what would you ask him?',
        littleOnes: 'What do you think Jesus would like to eat?',
        olderKids: 'What’s one thing about Jesus you want to be true about you?',
        prayer: 'Jesus, thank you for being with us tonight. Thank you for this food and this family. Make our hands and hearts like yours. Amen.',
      },
      ...[2, 3, 4, 5, 6, 7].map((n) => placeholderNight(n, 'NIGHT')),
    ],
  },
  'gods-dream': {
    id: 'gods-dream',
    unit: 'WEEK',
    nights: Array.from({ length: 52 }, (_, i) => placeholderNight(i + 1, 'WEEK')),
  },
};
