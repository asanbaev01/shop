import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Header from './components/heaeder/Header'
import Section from './components/section/Section'
import Top from './components/top/Top'
import Browse from './components/browse/Browse'
import Otzyv from './components/otzyv/Otzyv'
import Footer from './components/footer/Footer'
import Heaeder1 from './components/heaeder1/Heaeder1'
import Onelife from './components/onelife/Onelife'
import Causal from './components/casual/Causal'
import { Brand } from './components/brand/Brand'
function Home() {
  return (
    <>
          <Header />
      <Section />
      <Top />
      <Browse />
      <Otzyv />
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Heaeder1 />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sale" element={<Onelife />} />
        <Route path="/new" element={<Causal />} />
        <Route path="/brands" element={<Brand />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
