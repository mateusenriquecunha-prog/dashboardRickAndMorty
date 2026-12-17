import { Routes, Route, Link } from 'react-router-dom'

import './App.css';
import Personagens from './pages/Personagens'
import Episodios from './pages/Episodios'

function App() {
  return (
    <div>
      <header>
        <h1>Rick and Morty</h1>

       <nav style={{
  display: "flex",
  justifyContent: "center",
  gap: "20px"
}}>
  <Link to="/">Personagens</Link>
  <Link to="/episodios">Episódios</Link>
</nav>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={<Personagens />}
          />

          <Route
            path="/episodios"
            element={<Episodios />}
          />
        </Routes>
      </main>
    </div>
  )
}

export default App