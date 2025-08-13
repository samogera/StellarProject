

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


  // Add the user "You" at rank 1
  data.push({ 
      id: 'user-you',
      rank: 1, 
      name: 'You', 
      points: 85000, 
      level: 'Community Hero', 
      avatarSeed: 'You', // Use a consistent seed for 'You'
      country: 'Kenya',
      skills: ['DeFi', 'Soroban', 'Community Building'],
      title: 'Stellar Ambassador',
      bio: 'Passionate about decentralization and building the future on Stellar.',
      avatar: 'user'
  });


  for (let i = 2; i <= count; i++) {
    const points = Math.floor(45000 * Math.exp(-i / 40) + 1000 * Math.random());
    const level = levels.find(l => points >= l.min)?.name || 'Newcomer';
    
    const numSkills = Math.floor(Math.random() * 3) + 1;
    const userSkills = [...allSkills].sort(() => 0.5 - Math.random()).slice(0, numSkills);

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


export const generateEventsData = () => {
    const today = new Date();
    return [
        {
            title: 'Stellar Meridian 2024',
            description: 'The official annual Stellar conference. Join the ecosystem for two days of learning, collaboration, and celebration.',
            date: new Date(today.getFullYear(), 9, 18), // Oct 18
            time: '9:00 AM - 5:00 PM',
            location: 'Madrid, Spain',
            organizer: 'Stellar Development Foundation',
            organizerAvatar: 'SDF',
            attendees: 1250,
            image: 'major conference',
            isOnline: false,
            registrationLink: 'https://meridian.stellar.org/',
        },
        {
            title: 'Soroban Smart Contracts Workshop',
            description: 'A deep-dive workshop for developers looking to build smart contracts on Soroban. No prior experience required.',
            date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 14), // 2 weeks from now
            time: '11:00 AM - 1:00 PM',
            location: 'Online (Zoom)',
            organizer: 'Stellar DevRel',
            organizerAvatar: 'devrel',
            attendees: 350,
            image: 'coding workshop',
            isOnline: true,
            registrationLink: 'https://lu.ma/soroban-workshop',
        },
        {
            title: 'Nairobi Stellar Meetup: DeFi on Stellar',
            description: 'Join the Nairobi Stellar community to discuss the latest trends in DeFi and explore projects building on Stellar.',
            date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 21), // 3 weeks from now
            time: '6:00 PM - 8:00 PM',
            location: 'Nairobi Garage, Kilimani',
            organizer: 'Aria C.',
            organizerAvatar: 'Aria C.',
            attendees: 85,
            image: 'tech meetup',
            isOnline: false,
            registrationLink: 'https://www.meetup.com/stellar-nairobi/',
        },
         {
            title: 'Intro to Asset Issuance on Stellar',
            description: 'Learn how to create, issue, and manage custom assets on the Stellar network in this beginner-friendly session.',
            date: new Date(today.getFullYear(), today.getMonth() + 1, 5), // 5th of next month
            time: '2:00 PM - 3:00 PM',
            location: 'Online (YouTube)',
            organizer: 'Stellar University',
            organizerAvatar: 'university',
            attendees: 500,
            image: 'online webinar',
            isOnline: true,
            registrationLink: 'https://youtube.com/stellar',
        }
    ];
}

    