import ProjectCard from "./ProjectCard.jsx";
import projects from "./projects.js";

function App() {
return (
    <div className="bg-[url('/bg-portrait.svg')] md:bg-[url('/bg-landscape.jpg')] bg-cover bg-center w-full min-h-screen flex flex-col items-center justify-center" >
    <header className="font-bold text-4xl text-white mt-4">React Projects Hub</header>
    <main className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4" aria-label="Featured Projects">
      {projects.map((project) => ( <ProjectCard key={project.title} {...project}/> ))}
    </main>
    <footer className="flex flex-col gap-1 text-white text-sm mt-auto text-center p-4 sm:gap-6 sm:flex-row">
      <h3>Background images by <a href="https://unsplash.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Unsplash</a></h3>
      <p><a href="https://unsplash.com/illustrations/wavy-abstract-shapes-in-two-shades-of-purple-RoNbKVqvX9U?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">SocialBoy</a> (Portrait)</p>
      <p><a href="https://unsplash.com/photos/background-pattern-XRtQKfUFTao?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">Allison Saeng</a> (Landscape)</p>
    </footer>
    </div>
    )
};

export default App;
