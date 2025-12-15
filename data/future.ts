// app/data/future.ts
export type FuturePlan = {
  id: number;
  title: string;
  description: string;
};

export const futurePlans: FuturePlan[] = [
  {
    id: 1,
    title: "Our Goa trip",
    description: "No excuses, no cancellations. Just us, sunsets, and too many photos.",
  },
  {
    id: 2,
    title: "Weekend Getaway",
    description: "Surprise destination, just the two of us. Pack for all seasons!",
  },
  {
    id: 3,
     title: "Sunrise Breakfast",
    description: "Early morning drive to catch the sunrise with a picnic breakfast.",
  },
  {
    id: 4,
    title: "Stargazing Night",
    description: "Blanket, telescope, and your favorite snacks under the stars.",
  },
  {
    id: 5,
    title: "Road Trip",
    description: "No destination in mind, just good music and better company.",
  },
  {
    id: 6,
    title: "Movie Marathon",
    description: "All your favorite movies, my terrible commentary, and endless cuddles.",
  },
  
];
