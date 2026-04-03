import './App.css'
import heroImg from './assets/hero.png'

function App() {
  return (
    <div className="container">

      <h1>Welcome</h1>

      <img src={heroImg} alt="hero" width="200" />

      <p>This is my React project</p>

    </div>
  )
}

export default App