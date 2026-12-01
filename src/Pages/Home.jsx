import { useState } from "react"
import "../Component/Style/home.css"
// import Brand from "../assets/brand.avif";
// import Design from "../assets/design1.webp"
// import Social from "../assets/social.jpg";

export default function Home() {

    const [fproject, setFproject] = useState([
        { id: "101", imgUrl: "#", name: "Branding", title: "Modern Brand Identity", desc: "Building a bold and timeless brand." },
        { id: "102", imgUrl: "#", name: "Digital Experience", title: "Creative Website Design", desc: "A seamless and engaaging expericence." },
        { id: "103", imgUrl: "#", name: "Social Media", title: "Social Campaign", desc: "Turning ideas into impact." }
    ])

    return (<>

        <section className="home-container mb-4">
            <div className="container-fluid  px-4 px-md-5">


                <div className=" pt-4">

                    <h5 className="text-muted mt-5 fw-bold mb-4">
                        CREATIVE STUDIO
                        <span className="text-danger mx-2">.</span>
                        BRAND STRATEGY
                        <span className="text-danger mx-2">.</span>
                        DIGITAL CREATION
                    </h5>

                    <h2 className="display-3 fw-bold text-white mb-4">EVERYBODY LOVES.
                        <br />
                        A GOOD STORY.
                        <br />
                        <span className="text-danger">
                            WE LOVE TO BUILD THEM.
                        </span>
                    </h2>
                </div>

                <div className="row align-items-center mt-5 pt-4">
                    <div className="col-md-6">
                        <p className="text-light fw-semibold fs-3">We create meaningful stories,
                            <br />
                            ideas and digital experiences.
                        </p>
                    </div>

                    <div className="col-md-6 text-md-end mt-3 mt-md-0">
                        <a href="#about" className="btn btn-outline-light rounded-4 px-4 py-3 fw-bold">
                            EXPLORE MORE ↗
                        </a>

                    </div>
                </div>
            </div>


        </section>

        <div className="row align-items-center p-4">
            <p className="fs-5 mb-1 fw-semibold" style={{
                color: "orange"
            }}>Our Works</p>

            <div className="col-md-6">
                <h1 className="fw-bold">Featured Projects</h1>
            </div>

            <div className="col-md-6 text-md-end">
                <a href="#project" className="btn btn-outline-light border-0 border-bottom fw-bold text-dark px-5 py-2"
                    style={{
                        background: "transparent"
                    }}
                >view all projects</a>
            </div>

            <div className="row g-4 mt-3">

                {fproject.map((ele) => (
                     
                    <div className="col-12 col-md-6 col-lg-4" key={ele.id}>

                        <div className="card shadow-lg h-100">

                            <div className={`card-header project-image-${ele.id} bg-white border-0`}>
                                {/* <img src={ele.imgUrl} alt={ele.name} className="w-100 project-image" /> */}
                                <div className="mt-2">
                                    <span
                                        className="border px-3 py-2 rounded-pill"
                                        style={{ backgroundColor: "#dfc7c7c5" }}
                                    >
                                        {ele.name}
                                    </span>
                                </div>
                            </div>

                            <div className="card-body">

                                <div className="row align-items-center">

                                    <div className="col-8">
                                        <p className="fw-bold mb-1">
                                            {ele.title}
                                        </p>

                                        <span className="text-muted fw-semibold">
                                            {ele.desc}
                                        </span>
                                    </div>

                                    <div className="col-4 text-end">
                                        <button className="btn btn-outline-dark fw-bold fs-4 rounded-pill">
                                            →
                                        </button>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>
                ))}

            </div>
        </div>
    </>)
}