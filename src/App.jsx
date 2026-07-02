

import { Routes, Route, Link } from 'react-router-dom';
import {Home} from './pages/Home'
import {Sobre} from './pages/Sobre'
import {Contato} from './pages/Contato'
import { Painel } from './pages/Painel'
import './App.css'
import { Posts } from './pages/buscacep';

function App() {


  return (
    <>
      <div>
        <Painel />
        <Routes>
          <Route path="buscacep" element={<Posts />} />

            <Route path="/" element={<Home />} />
            <Route path="sobre" element={<Sobre />} />
            <Route path="contato" element={<Contato />} />
        
        </Routes>
      </div>
    </>
  )
}

export default App
