export const generateLeaderboardData = (count: number) => {
  const data = [];
  const levels = [
    { name: 'Community Hero', min: 25000 },
    { name: 'Mentor Star', min: 15000 },
    { name: 'Event Organizer', min: 10000 },
    { name: 'Recruiter', min: 5000 },
    { name: 'Community Starter', min: 1000 },
  ];
  const firstNames = ['Aria', 'Leo', 'Zoe', 'Max', 'Mia', 'Kai', 'Eva', 'Eli', 'Noa', 'Ian', 'Grace', 'John', 'Alice', 'Sam'];
  const lastInitials = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'];
  const countries = ['Kenya', 'Nigeria', 'South Africa', 'Ghana', 'Egypt', 'Tanzania'];
  const allSkills = ['DeFi', 'Soroban', 'Community', 'Events', 'Stellar Core', 'Marketing', 'Content', 'Go', 'Rust', 'JS'];
  const titles = ['DeFi Specialist', 'Core Developer', 'Marketing Guru', 'Content Creator', 'Event Organizer'];
  const bios = [
      'An expert with over 3 years of experience building on Stellar. Loves helping newcomers navigate the ecosystem.',
      'A core contributor to the Stellar protocol. Enjoys mentoring developers on complex technical topics.',
      'Has organized some of the largest Stellar meetups. Can help you create and promote amazing events.',
      'Passionate about creating educational content and fostering a positive community environment.'
  ];
   const avatarHints = ['professional woman', 'professional man', 'woman portrait', 'person smiling', 'developer headshot', 'tech conference speaker'];


  for (let i = 1; i <= count; i++) {
    const points = Math.floor(30000 * Math.exp(-i / 40) + 1000 * Math.random());
    const level = levels.find(l => points >= l.min)?.name || 'Newcomer';
    
    const numSkills = Math.floor(Math.random() * 3) + 1;
    const userSkills = [...allSkills].sort(() => 0.5 - Math.random()).slice(0, numSkills);
    
    if (i === 5) {
         data.push({ 
             id: 'user-you',
             rank: 5, 
             name: 'You', 
             points: 12500, 
             level: 'Mentor Star', 
             avatarSeed: 'You', // Use a consistent seed for 'You'
             country: 'Kenya',
             skills: ['DeFi', 'Soroban', 'Community Building'],
             title: 'Stellar Ambassador',
             bio: 'Passionate about decentralization and building the future on Stellar.',
             avatar: 'user'
        });
         continue;
    }

    const name = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastInitials[Math.floor(Math.random() * lastInitials.length)]}.`;
    const country = countries[Math.floor(Math.random() * countries.length)];
    const avatarSeed = name;

    data.push({
      id: `user-${i}`,
      rank: i,
      name: name,
      points: points,
      level: level,
      avatarSeed: avatarSeed,
      country: country,
      skills: userSkills,
      title: titles[Math.floor(Math.random() * titles.length)],
      bio: bios[Math.floor(Math.random() * bios.length)],
      avatar: avatarHints[Math.floor(Math.random() * avatarHints.length)]
    });
  }
  return data;
};
