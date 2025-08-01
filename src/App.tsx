import './App.css'
import NavBar from './components/Navbar/navbar'
import About from './pages/about'
import Home from './pages/home'
import NewsUpdates from './pages/news-and-updates'
import WhyPage from './pages/why-a-buyers'


function App() {

  return (
    <>
      <NavBar/>
      <Home/>
      <About/>
      <WhyPage/>
      <NewsUpdates/>
    </>
  )
}

export default App
