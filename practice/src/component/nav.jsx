import { useEffect, useState } from "react"
import { FaBars } from "react-icons/fa";


const Nav = () => {

    const [ShowToggler, setShowToggler] = useState(false)
    const [sticky, setSticky] = useState(false)

    useEffect(() => {

        const handleScroll = () => {

            if (window.scrollY > 50) {
                setSticky(true)
            } else {
                setSticky(false)
            }

        }

        window.addEventListener("scroll", handleScroll)

        return () => window.removeEventListener("scroll", handleScroll)

    }, [])



    return (
        <>
            <nav className={sticky ? "navbar active" : "navbar"}>


                <div className="logo">
                    <img src="image/logo-light.svg" alt="logo" width="200px" className="light-logo" />


                </div>
                <div className="menu" onClick={() => setShowToggler(!ShowToggler)}>
                    {/* <i class="fa-solid fa-bars"></i> */}
                    <FaBars />
                </div>

                <ul className={ShowToggler ? "nav-links active" : "nav-links"} >
                    <li><a href="">about</a></li>
                    <li><a href="">portfolio</a></li>
                    <li><a href="">services</a></li>
                    <li><a href="">pricing</a></li>
                    <li><a href="">blog</a></li>
                    <li><a href="">contact</a></li>
                </ul>
                <button className="book-btn">book now</button>
            </nav>



        </>
    )
}
export default Nav