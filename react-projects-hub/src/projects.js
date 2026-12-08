import firstReactAppImg from "./assets/my-first-react-app.png";
import jobBoardImg from "./assets/job-board.png";
import tailwindCardImg from "./assets/tailwind-card-app.png";
import passwordGeneratorImg from "./assets/password-generator.png";
import filmReviewAppImg from "./assets/film-review-app.png";
import investmentCalcProjectImg from "./assets/investment-calc-project.png";

/*the \n in the title of the investment calculator project forces a line break in the card title (with tailwind's "whitespace-pre-line on the h3 element) */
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
  {
    title: "Password Generator",
    description:
      "A customisable password generator powered by a custom React hook, allowing users to configure password length and character complexity while receiving real-time strength feedback and instant clipboard copy functionality.",
    image: passwordGeneratorImg,
    liveUrl: "https://pw-generator-project.netlify.app/",
  },
  {
    title: "Film Review App",
    description:
      "A responsive movie discovery app powered by the TMDB REST API, featuring dynamic rating filters, sorting by release date or score, detailed film cards, and PropTypes data validation.",
    image: filmReviewAppImg,
    liveUrl: "https://film-review-app.netlify.app/",
  },
  {
    title: "Money Builder\n(Investment Calculator)",
    description:
      "An interactive investment growth calculator featuring multi-currency formatting (GBP, USD, EUR), monthly and yearly projection toggles, a Chart.js growth graph, and one-click PDF report generation.",
    image: investmentCalcProjectImg,
    liveUrl: "https://investment-calc-project.netlify.app/",
  },
];

export default projects;
