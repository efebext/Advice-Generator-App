

const adviceText = document.getElementsByClassName('advice');
const button = document.getElementsByClassName('btn')[0];


// LIST OF ADVICE
const adviceList = [
  "Believe in yourself.",
  "Take breaks when you need them.",
  "Consistency beats motivation.",
  "Don't compare your journey to others.",
  "Learn something new every day.",
  "Start small, think big.",
  "Stay positive and keep moving forward.",
  "Embrace challenges as opportunities.",
  "Practice gratitude daily.",
  "Every Seconds Counts In Life",
  "Surround yourself with supportive people.",
];


button.addEventListener('click', () => {
  const randomIndex = Math.floor(Math.random() * adviceList.length);
  adviceText[0].innerText = `"${adviceList[randomIndex]}"`;
});

