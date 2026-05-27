import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectList from './components/ProjectList';

function App(){
    return(
        <div className="app-container">
            <div className="background-animation">
                <div className="onda"></div>
                <div className="onda"></div>
                <div className="onda"></div>
            </div>
            <Navbar></Navbar>
            <main>
            <Hero></Hero>
            <ProjectList></ProjectList>
            </main>
            <footer className="footer">
                <h3>Tiziano Ortiz</h3>
                <p>Estudiante de la tecnicatura universitaria en programacion -UTN HAEDO</p>
                <p style={{marginTop:'10px', fontSize:'0.9rem', color:'#888'}}>@2026 Todos los derechos reservados</p>
            </footer>
        </div>
    );
}
export default App;