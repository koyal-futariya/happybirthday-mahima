// app/data/memories.ts
export type Memory = {
  id: number;
  yearOrDate: string;
  title: string;
  description: string;
  image?: string;
};

export const memories: Memory[] = [
 
  {
    id: 1,
    yearOrDate: "2022",
    title: "First Glance",
    description: "We met in a clothes shop, both there to buy our uniforms. Our first interaction was just a look—one that made me feel you were distant and rude. I never knew that moment would quietly become the beginning of a bond I'd later cherish.",
    image: "/bdy-1.jpeg",
  },
  {
    id: 2,
    yearOrDate: "2022",
    title: "From Strangers to Seatmates",
    description: "We met again during college induction with casual hellos and quiet smiles. When classes began, we ended up in the same section, both without friends. Sitting on the same bench, we slowly began choosing each other—starting with lunch separately, and then, little by little, having it together.",
    image: "/practical.jpeg",
  },
  {
    id: 3,
    yearOrDate: "2023",
   title: "Growing Closer",
    description: "As time passed, our bond slowly grew stronger. You began trusting me with your secrets, while I was still laughing, joking, and seeing us as just friends. But your presence slowly made me realize I wasn't alone anymore—I had someone I could trust, gossip with, share my own secrets with, and truly open up to without fear, something I had never felt with any friend before.",
    image: "/antaragini.jpeg",
  },
  {
    id: 4,
    yearOrDate: "2023",
    title: "Opening Up",
    description: "I still remember sitting together at the badminton court, talking about our family problems. We cried, listened, and comforted each other in silence. Sharing things I had never had the courage to say to any of my friends felt like putting down a heavy burden I had carried for so long—and for that, I'm truly grateful to you.",
    image: "/fuelhead.jpg",
  },
  {
    id: 5,
    yearOrDate: "2024",
    title: "Our Café Moments",
    description: "I love how it was always just the two of us—going to cafés together, ordering way too much food, and sitting there for hours without realizing how time passed. We talked about everything, laughed a lot, and shared the smallest thoughts so easily. Those moments felt easy, comfortable, and quietly special.",
    image: "/fuelhead.jpg",
  },
  {
    id: 6,
    yearOrDate: "2024",
    title: "Manali Memories",
    description: "Our Manali trip gave us memories we'll always smile about. From dancing and enjoying ourselves in the hotel, to running around knocking on our friends' and mam's doors, and even getting into small fights with others—everything felt full of laughter and chaos. Somewhere between all that madness, we created memories that still feel alive whenever I think about them.",
    image: "/antaragini.jpeg",
  },
  {
    id: 7,
    yearOrDate: "2025",
    title: "Growing Together",
    description: "By the start of 2025, we truly knew each other. The fun continued—in classes, while going to new places, and in all the little moments in between. Along with the laughter came understanding and maturity, where we learned each other better and handled things with more patience and care.",
    image: "/bdy-1.jpeg",
  },
  {
    id: 8,
    yearOrDate: "2025",
    title: "Still Us",
    description: "In our 7th semester internship, we're in different places, yet nothing feels different. Every new thing that happens, you're still the first person I want to share it with. Being apart doesn't mean we're distant—it just means the fun is waiting. We'll travel more, eat way too much food, and always make time for each other, no matter where we are.",
    image: "/antaragini.jpeg",
  },
  
];
