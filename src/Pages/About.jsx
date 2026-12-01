import Image from "../assets/header-Image.jpeg"
import "../Component/Style/about.css"

export default function About() {


    return (< main 
        style={{
            backgroundColor: "#fff9f4"
        }}>

        <section className="about-page">

            <div className="container-fluid p-4 mt-4">

                <p className="fs-5 fw-semibold"
                    style={{
                        color: "orange"
                    }}>
                    ABOUT CULTRE BOAT
                </p>

                <div className="row align-items-center">

                    <div className="col-md-4 border-end border-dark">
                        <h1 className="fw-bold display-5">A Creative studio
                            <br />
                            for curious minds,</h1>

                        <p className="fw-semibold mt-0">
                            We're a team of designers, developers and strategists
                            <br />
                            who believe in the power of creativity to build
                            <br />
                            stronger brands and better digital experiences.
                        </p>

                        <div>
                            <a href="#" className="btn btn-outline-light border-2 border-dark border-bottom fw-semibold text-dark px-5 py-2 mt-md-1">Learn More</a>
                        </div>
                    </div>

                    <div className="col-md-8 about-feed d-flex justify-content-evenly align-items-center text-center">

                        <div className="mt-md-0 px-3">
                            <h1 className="display-1 fw-bold">50+</h1>
                            <p className="mt-md-0 fw-semibold">Happy Clients</p>
                        </div>
                        <div className="mt-md-0 px-3">
                            <h1 className="display-1 fw-bold">100+</h1>
                            <p className="mt-md-0 fw-semibold">Projects Delivered</p>
                        </div>
                        <div className="mt-md-0 px-3">
                            <h1 className="display-1 fw-bold">5+</h1>
                            <p className="mt-md-0 fw-semibold">Year of Experience</p>
                        </div>
                    </div>
                </div>
            </div>

        </section>

        <section>
            <div className="continaer-fluid p-4 mt-4">
                <p className="fw-semibold fs-5 mb-0"
                    style={{
                        color: "orange"
                    }}>HOW WE WORK</p>

                <div className="col-md-4">
                    <h1 className="fw-bold">Our Process</h1>
                </div>
            </div>

            <div className="row g-4 process-container">
                <div className="col-12 col-sm-6 col-lg-3">


                    <div className="d-flex align-items-center">
                        <div className="process-circle">01</div>
                        <div className="process-line"></div>
                    </div>

                    <h3 className="fw-bold mt-4">Discover</h3>
                    <p>Understand your goals and ideas.</p>
                </div>


                <div className="col-12 col-sm-6 col-lg-3">
                    <div className="d-flex align-items-center">
                        <div className="process-circle">02</div>
                        <div className="process-line"></div>
                    </div>

                    <h3 className="fw-bold mt-4">Design</h3>
                    <p>Turn ideas into stunning designs.</p>
                </div>

                <div className="col-12 col-sm-6 col-lg-3">
                    <div className="d-flex align-items-center">
                        <div className="process-circle">03</div>
                        <div className="process-line"></div>
                    </div>

                    <h3 className="fw-bold mt-4">Develop</h3>
                    <p>Bring your vision to life with clean code.</p>
                </div>

                <div className="col-12 col-sm-6 col-lg-3">

                    <div className="d-flex align-items-center">
                        <div className="process-circle">04</div>
                        {/* <div className="process-line"></div> */}
                    </div>

                    <h3 className="fw-bold mt-4">Grow</h3>
                    <p>Launch and grow together.</p>
                </div>


            </div>
        </section>

    </main>)
}