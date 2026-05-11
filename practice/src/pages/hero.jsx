import { useState } from "react"



const Hero = () => {


    const images = [
        "/image/hero1.jpg",
        "/image/hero2.jpg",
        "/image/hero3.jpg",
        "/image/hero4.jpg",
    ]
    const [image, setimage] = useState(images[0])



    return (
        <>

            <section className="hero" style={{ backgroundImage: `url(${image})` }}>
                <div className="overlay">

                    <h1>
                        Transforming Spaces <br />
                        Into Extraordinary <br />
                        Experiences
                    </h1>

                    <p>Award-winning interior design studio crafting timeless, sophisticated environments for discerning clients across residential, commercial, and hospitality sectors.</p>

                    <div className="btns">
                        <button
                            className={image === images[0] ? "active-btn" : "glass-btn"}
                            onClick={() => setimage(images[0])}
                        >
                            Residential <span>(18)</span>
                        </button>

                        <button
                            className={image === images[1] ? "active-btn" : "glass-btn"}
                            onClick={() => setimage(images[1])}
                        >
                            Commercial <span>(12)</span>
                        </button>

                        <button
                            className={image === images[2] ? "active-btn" : "glass-btn"}
                            onClick={() => setimage(images[2])}
                        >
                            Hospitality <span>(9)</span>
                        </button>

                        <button
                            className={image === images[3] ? "active-btn" : "glass-btn"}
                            onClick={() => setimage(images[3])}
                        >
                            Retail <span>(8)</span>
                        </button>
                    </div>



                    <div className="her-bottom-btns">
                        <button className="protfo">View Portfolio</button>
                        <button className="contact-hero">Contact Us</button>
                    </div>

                </div>




            </section>
        </>
    )
}

export default Hero