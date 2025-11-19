// Dummy token data generator
export const generateDummyTokens = () => {
  const tokenNames = [
    { symbol: 'PINGU', name: 'NOOT NOOT!', image: 'https://picsum.photos/seed/pingu/64' },
    { symbol: 'SOL2', name: 'Solana2', image: 'https://picsum.photos/seed/sol2/64' },
    { symbol: 'DOMER', name: 'domer', image: 'https://picsum.photos/seed/domer/64' },
    { symbol: 'Chillnigas', name: 'Chillnigas', image: 'https://picsum.photos/seed/chill/64' },
    { symbol: 'CHIMP', name: 'chimp', image: 'https://picsum.photos/seed/chimp/64' },
    { symbol: 'SUCKER', name: 'sucker', image: 'https://picsum.photos/seed/sucker/64' },
    { symbol: 'LONG', name: 'Ola Drama', image: 'https://picsum.photos/seed/long/64' },
    { symbol: 'PORNHUB', name: 'PORNHUB OFFICIAL', image: 'https://picsum.photos/seed/porn/64' },
    { symbol: 'KUMMA', name: 'Evil AI Bear', image: 'https://picsum.photos/seed/kumma/64' },
    { symbol: 'POTUS', name: 'Pengu of the United States', image: 'https://picsum.photos/seed/potus/64' },
    { symbol: 'PEPE', name: 'Pepe', image: 'https://picsum.photos/seed/pepe/64' },
    { symbol: 'BONK', name: 'Bonk', image: 'https://picsum.photos/seed/bonk/64' },
    { symbol: 'WIF', name: 'dogwifhat', image: 'https://picsum.photos/seed/wif/64' },
    { symbol: 'BRETT', name: 'Brett', image: 'https://picsum.photos/seed/brett/64' },
    { symbol: 'POPCAT', name: 'Popcat', image: 'https://picsum.photos/seed/popcat/64' },
    { symbol: 'MEW', name: 'cat in a dogs world', image: 'https://picsum.photos/seed/mew/64' },
    { symbol: 'GIGA', name: 'Giga', image: 'https://picsum.photos/seed/giga/64' },
    { symbol: 'FWOG', name: 'fwog', image: 'https://picsum.photos/seed/fwog/64' },
    { symbol: 'PONKE', name: 'Ponke', image: 'https://picsum.photos/seed/ponke/64' },
    { symbol: 'MOODENG', name: 'Moo Deng', image: 'https://picsum.photos/seed/moodeng/64' },
  ];

  const randomPrice = () => (Math.random() * 10).toFixed(4);
  const randomMarketCap = () => Math.floor(Math.random() * 10000000) + 100000;
  const randomChange = () => (Math.random() * 200 - 100).toFixed(0);
  const randomTime = () => Math.floor(Math.random() * 60) + 1;
  const randomPercentage = () => Math.floor(Math.random() * 100);
  const randomUsers = () => Math.floor(Math.random() * 500);
  const randomLikes = () => Math.floor(Math.random() * 50);
  const randomComments = () => Math.floor(Math.random() * 20);
  const randomStars = () => `${Math.floor(Math.random() * 100)}/${Math.floor(Math.random() * 10000)}`;

  return tokenNames.map((token, index) => ({
    id: `token-${index}`,
    symbol: token.symbol,
    name: token.name,
    image: token.image,
    price: randomPrice(),
    marketCap: randomMarketCap(),
    change24h: parseFloat(randomChange()),
    time: randomTime(),
    users: randomUsers(),
    likes: randomLikes(),
    comments: randomComments(),
    stars: randomStars(),
    percentages: {
      p1: randomPercentage(),
      p2: randomPercentage(),
      p3: randomPercentage(),
      p4: randomPercentage(),
    },
    transactions: Math.floor(Math.random() * 10) + 1,
    solAmount: (Math.random() * 0.5).toFixed(2),
  }));
};

export const categorizeDummyTokens = (tokens: any[]) => {
  const shuffled = [...tokens].sort(() => Math.random() - 0.5);
  const third = Math.ceil(shuffled.length / 3);
  
  return {
    newPairs: shuffled.slice(0, third).map(t => ({ ...t, category: 'new-pairs' })),
    finalStretch: shuffled.slice(third, third * 2).map(t => ({ ...t, category: 'final-stretch' })),
    migrated: shuffled.slice(third * 2).map(t => ({ ...t, category: 'migrated' })),
  };
};