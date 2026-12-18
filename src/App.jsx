import Cabecalho from "./components/Cabecalho";
import EventoCard from "./components/EventoCard";
import Rodape from "./components/Rodape";
import { eventos } from "./data/eventos";
import "./App.css";

function App() {
  return (
      <div className="pagina">
        <Cabecalho
            titulo="EventHub"
            subtitulo="Vitrine de eventos acadêmicos, culturais e tecnológicos"
        />

        <main className="container principal">
          <div className="topo-secao">
            <h2>Próximos eventos</h2>
            <span>{eventos.length} cadastrados</span>
          </div>

          <section className="grade-eventos">
            {eventos.map((evento) => (
                <EventoCard
                    key={evento.id}
                    titulo={evento.titulo}
                    data={evento.data}
                    local={evento.local}
                    categoria={evento.categoria}
                    vagas={evento.vagas}
                />
            ))}
          </section>
        </main>

        <Rodape
            projeto="Projeto Integrador — Front-end React"
            dupla="Dupla: Eduardo De Souza Batista e Sara Souza Rodrigues "
        />
      </div>
  );
}

export default App;
