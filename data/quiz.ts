// app/data/quiz.ts
export type QuizQuestion = {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export const quizQuestions: QuizQuestion[] = [
 {
  id: 2,
  question: "What's my favorite color?",
  options: ["Pink", "Blue", "Black", "Red"],
  correctIndex: 0,
  explanation: "Pink has always been my favorite color! It's so vibrant and happy.",
},
{
  id: 3,
  question: "What's my favorite food?",
  options: ["Pizza", "Pasta", "Biryani", "Sushi"],
  correctIndex: 2,
  explanation: "I can never resist a good plate of biryani!",
},
{
  id: 4,
  question: "What's my dream travel destination?",
  options: ["Paris", "Maldives", "Japan", "Switzerland"],
  correctIndex: 1,
  explanation: "Maldives has always been my dream destination for its beautiful beaches!",
},
{
  id: 5,
  question: "What's my favorite type of movie?",
  options: ["Romantic", "Action", "Comedy", "Thriller"],
  correctIndex: 0,
  explanation: "I love romantic movies the most, especially when we watch them together!",
},
{
  id: 6,
  question: "What's my favorite season?",
  options: ["Summer", "Winter", "Monsoon", "Spring"],
  correctIndex: 1,
  explanation: "Winter is my favorite because I love the cold weather and cozy vibes!",
},
{
  id: 7,
  question: "What's my favorite thing to do on weekends?",
  options: ["Sleeping", "Watching movies", "Going out", "Reading"],
  correctIndex: 2,
  explanation: "I love going out and exploring new places, especially with you!",
},
{
  id: 8,
  question: "What's my favorite type of music?",
  options: ["Pop", "Rock", "Hip Hop", "Classical"],
  correctIndex: 0,
  explanation: "I love pop music because it's so catchy and fun to sing along to!",
},
{
  id: 9,
  question: "What's my favorite memory of us?",
  options: ["Our first date", "Our first trip together", "Our first fight", "Our first movie"],
  correctIndex: 1,
  explanation: "Our first trip together was so special and memorable for me!",
},
{
  id: 10,
  question: "What's my favorite thing about you?",
  options: ["Your smile", "Your kindness", "Your sense of humor", "Everything!"],
  correctIndex: 3,
  explanation: "I love everything about you, that's why you're so special to me!",
}
  // add more
];
