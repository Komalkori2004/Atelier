
import {
    FaHome,
    FaBuilding,
    FaMagic,
    FaPalette,
    FaBalanceScale,
    FaSyncAlt,
} from "react-icons/fa"


const Service = () => {

    const services = [

        {
            icon: <FaHome />,
            title: "Residential Design",
            description: "Creating personalized, functional, and aesthetically pleasing living spaces that reflect the unique tastes and lifestyles of our clients."
        }
        , {
            icon: <FaBuilding />,
            title: "Commercial Design",
            description: "Crafting innovative and efficient commercial spaces that enhance brand identity, foster productivity, and create memorable experiences for customers and employees alike."
        },

        {
            icon: <FaMagic />,
            title: "Hospitality Design",
            description: "Designing inviting and functional hospitality spaces that blend aesthetics with comfort, creating memorable experiences for guests while maximizing operational efficiency for our clients."
        },
        {
            icon: <FaPalette />,
            title: "Retail Design",
            description: "Creating visually captivating and functional retail spaces that enhance brand identity, engage customers, and drive sales through innovative design solutions."
        },
        {
            icon: <FaBalanceScale />,
            title: "Sustainable Design",
            description: "Integrating eco-friendly practices and materials into our designs to create sustainable spaces that minimize environmental impact while maximizing functionality and aesthetics."
        }
        , {
            icon: <FaSyncAlt />,
            title: "Renovation & Remodeling",
            description: "Transforming existing spaces through innovative renovation and remodeling solutions that enhance functionality, aesthetics, and overall value while preserving the unique character of the original design."
        }

    ]

    return (<>

        <section className="home-service">

            <div className="service-top">
                <span>Our Services</span>


                <h2>
                    Comprehensive Design Services
                </h2>
                <p> From concept to completion, we offer a full spectrum of
                    interior design services tailored to elevate every space.</p>
            </div>

            <div className="service-grid">
                {services.map((services, index) => {
                    return (
                        <div className="service-card" key={index}>
                            <div className="icon-box">
                                {services.icon}
                            </div>
                            <h3>{services.title}</h3>
                            <p>{services.description}</p>
                            <a href="#">
                                Learn more →
                            </a>
                        </div>
                    )
                })}
            </div>



        </section>



    </>)





}

export default Service


