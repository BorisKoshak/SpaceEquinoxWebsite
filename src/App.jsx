import './App.css'
import { useState } from 'react'

function App() {
  let [page, setPage] = useState("MainPage");
  const handleSubmit = (e) => {
    e.preventDefault();
    const suggestion = e.target[0].value;
    sendSuggestion(suggestion);}
  function sendSuggestion(suggestion){
    fetch(`http://localhost:3000/suggestions/${suggestion}`, {method: 'GET', headers: {'Content-Type': 'application/json'}});}
  return (
    <>
      <header>
        <img src={`${import.meta.env.BASE_URL}NSAC.png`} alt="NasaSpaceAppsChallenge" draggable={false} onClick={() => setPage("MainPage")}/>
        <h1 className="michroma-regular"><a href="https://www.spaceappschallenge.org/2026/" target="_blank" rel="noopener noreferrer">NASA SpaceAppsChallenge 2026</a></h1>
        <img src={`${import.meta.env.BASE_URL}Logo.png`} alt="SpaceEquinox" draggable={false} onClick={() => setPage("MainPage")}/>
      </header>
      <div className="App">
        {(page == "MainPage") ? <section className="MainPage Home">
          <img src={`${import.meta.env.BASE_URL}SE.png`} alt="Background" draggable={false}  className="SpaceEquinoxBackground"/>
          <nav className="MainPageNav hover">
            <h1 className="michroma-regular">SpaceEquinox</h1>
            <p>Health Monitoring Software for Astronauts on Space Missions</p>
            <img src={`${import.meta.env.BASE_URL}WorkPlace.jpg`} alt="SpaceEquinox WorkSpace" draggable={false}/>
            <nav id="MainPageNavButtons">
              <button className="michroma-regular" onClick={() => setPage("About")}>About</button>
              <button className="michroma-regular" onClick={() => setPage("Contact")}>Contact</button>
            </nav>
          </nav>
        </section> : 
        (page == "About") ? <section className="MainPage About">
          <img src={`${import.meta.env.BASE_URL}BG2.jpg`} alt="Background" draggable={false} className="SpaceEquinoxBackground"/>
          <nav className="MainPageNav hover">
            <h1 className="michroma-regular">About us:</h1>
            <nav>
              <p>Our handbuilt smart watch assists cosmonauts' health maintenance on the space mission and after it - in the process of rehabilitation. The first model features modern accelerometer, gyroscope, magnetometer sensors, wifi and bluetooth chips, as well as haptic motors, microphones and speakers. Together, they enable our users to keep the rehabilitational process as efficient as possible during and after space missions.</p>
              <img src={`${import.meta.env.BASE_URL}Watch.png`} alt="SpaceEquinox Watch" draggable={false}/>
            </nav>
            <nav id="MainPageNavButtons">
              <button className="michroma-regular" onClick={() => setPage("MainPage")}>Home</button>
              <button className="michroma-regular" onClick={() => setPage("Contact")}>Contact</button>
            </nav>
          </nav>
        </section> : 
        (page == "Contact") ? <section className="MainPage Contact">
          <img src={`${import.meta.env.BASE_URL}BG3.webp`} alt="Background" draggable={false}  className="SpaceEquinoxBackground"/>
          <nav className="MainPageNav hover">
            <h1 className="michroma-regular">Our Contacts:</h1>
            <p>Our email: spaceequinoxwatch@gmail.com</p>
            <nav style={{"box-shadow": "1px 1px 5px rgba(59, 75, 255, 0.5)"}}>
              <form onSubmit={handleSubmit} style={{"width": "100%", "display": "flex", "justify-content": "space-around"}}>
                <input type="text" placeholder="Enter your suggestions..." style={{"width": "70%"}} name="suggestion"/>
                <input type="submit" value="Submit" className="michroma-regular" style={{"width": "20%", "cursor":"pointer"}}/>
              </form>
            </nav>
            <nav id="MainPageNavButtons">
              <button className="michroma-regular" onClick={() => setPage("MainPage")}>Home</button>
              <button className="michroma-regular" onClick={() => setPage("About")}>About</button>
            </nav>
          </nav>
        </section> : null}
      </div>
      <footer>
        <h1 className="michroma-regular"><a href="https://www.spaceappschallenge.org/2026/find-a-team/spaceequinox/" target="_blank" rel="noopener noreferrer">Team SpaceEquinox</a></h1>
        <p>Kazakhstan, 2026</p>
      </footer>
    </>
  )
}

export default App
