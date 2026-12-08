import PropTypes from "prop-types";

const ProjectCard = ({ title, description, image, liveUrl}) => {
  return (
    <article className="flex flex-col gap-5 shadow-lg p-4 bg-white/20 backdrop-blur-lg border border-white/40 rounded-xl text-white hover:bg-white/30 transition-transform duration-300">
        <img className="w-full aspect-video object-cover object-top rounded-sm" src={image} alt={`Screenshot of ${title}`} />
        <div className="flex flex-1 flex-col">
            <h3 className="text-2xl font-bold text-center mb-2 whitespace-pre-line min-h-16">{title}</h3>
            <p className="flex-1 text-pretty leading-relaxed">{description}</p>
            <a className="border rounded-md bg-amber-500 text-slate-800 font-semibold hover:bg-amber-400 block m-auto w-fit py-1 px-3 mt-6" href={liveUrl} target="_blank" rel="noopener noreferrer">View Live</a>
        </div>
    </article>
  )
};

ProjectCard.propTypes = {
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    image: PropTypes.string.isRequired,
    liveUrl: PropTypes.string.isRequired,
};

export default ProjectCard;