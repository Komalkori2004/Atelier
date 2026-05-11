

const Projects = () => {


    const project = [
        {
            image: "/image/pro1.jpg",
            category: "RESIDENTIAL",
            title: "Mandarin Oriental Suite",
            className: "small"
        },
        {
            image: "/image/pro2.jpg",
            category: "COMMERCIAL",
            title: "The Ritz-Carlton Lobby",
            className: "small"
        },
        {
            image: "/image/pro-3.jpg",
            category: "RESIDENTIAL",
            title: "Modern Villa",
            className: "tall"
        }
        , {
            image: "/image/pro-4.jpg",
            category: "RESIDENTIAL",
            title: "Luxury Living Room",
            className: "small"
        },
        {
            image: "/image/pro5.jpg",
            category: "COMMERCIAL",
            title: "Wynwood Gallery",
            className: "tall"
        }
        
    ]


    return (<>

        <section className="projects">
            <div className="project-top">

                <span>
                    Our Work
                </span>

                <h2>
                    Featured Projects
                </h2>

                <p>
                    A curated selection of our most transformative
                    design projects across residential and commercial spaces.
                </p>

            </div>
            <div className="project-grid">

                {
                    project.map((project, index) => {

                        return (

                            <div
                                className={`project-card ${project.className}`}
                                key={index}
                            >

                                <img
                                    src={project.image}
                                    alt={project.title}
                                />
                                <div className="project-content">

                                    <span>
                                        {project.category}
                                    </span>

                                    <h3>
                                        {project.title}
                                    </h3>

                                </div>

                            </div>
                        )
                    })
                }

            </div>
            <button className="project-btn">
                View All Projects →
            </button>

        </section>


    </>)
}
export default Projects