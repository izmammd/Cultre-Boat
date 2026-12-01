import { Link, NavLink } from "react-router-dom";


export default function Navbar() {


    return (< main className="border-bottom sticky-top bg-white ">

        <nav className="navbar navbar-expand-lg">

            <div className="container-fluid px-4 px-lg-5 ">

                <a className="navbar-brand fw-bold fs-3" href="#home">CULTRE BOAT</a>

                <button className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#mainNavbar">

                    <span className="navbar-toggler-icon"></span>

                </button>

                <div className="collapse navbar-collapse" id="mainNavbar">

                    <ul className="navbar-nav ms-auto gap-lg-4">

                        <li className="nav-item">
                            <a className="nav-link" href="#home">Home</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#about">About</a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#contact">Contact</a>
                        </li>

                    </ul>

                </div>

            </div>

        </nav>

    </main>)
}