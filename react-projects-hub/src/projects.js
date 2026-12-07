import firstReactAppImg from "./assets/my-first-react-app.png";
import jobBoardImg from "./assets/job-board.png";
import tailwindCardImg from "./assets/tailwind-card-app.png";

const projects = [
  {
    title: "My First React App",
    description:
      "A multi-feature sandbox exploring core React fundamentals, including reusable component composition, state-driven UI updates, and conditional rendering.",
    image: firstReactAppImg,
    liveUrl: "https://react-essentials-application.netlify.app/",
  },
  {
    title: "Job Board",
    description:
      "A dual-panel productivity dashboard combining a searchable Job Board — complete with live ticket status summaries, visibility toggles, and inline editing — with a categorized To-Do tracker organized across four workflow stages.",
    image: jobBoardImg,
    liveUrl: "https://job-board-app-project.netlify.app/",
  },
  {
    title: "Tailwind Card App",
    description:
      "A responsive card generator styled with Tailwind CSS, featuring a light/dark mode theme toggle and a controlled form to dynamically render custom cards with images, descriptions, and call-to-action buttons.",
    image: tailwindCardImg,
    liveUrl: "https://tailwind-card-app.netlify.app/",
  },
];
