import Navbar from "./Component/Navbar"
import Home from "./Pages/Home"
import About from "./Pages/About"
import "./Component/Style/App.css"



function App() {

  return (
    < main style={{
      // backgroundColor: "#f3f0f0",
      backgroundColor: "#FAF7F2"
    }}>
      <Navbar />

      <div id="home">
        <Home />
      </div>
      <div id="about">
        <About />
      </div>
    </main>
  )
}

export default App