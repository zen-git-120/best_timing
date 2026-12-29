import topImg from './assets/topimg.png'
import './App.css'
import Button from './Button.jsx'


function App() {

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={topImg} className="top" alt="top img" />
        </div>
        <Button label="始める" />
      </section>
    </>
  )
}

export default App
