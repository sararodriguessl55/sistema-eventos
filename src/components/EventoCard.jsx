function EventoCard({ titulo, data, local, categoria, vagas }) {
    return (
        <article className="evento-card">
            <span className="categoria">{categoria}</span>
            <h3>{titulo}</h3>
            <ul className="detalhes">
                <li><strong>Data:</strong> {data}</li>
                <li><strong>Local:</strong> {local}</li>
                <li><strong>Capacidade:</strong> {vagas}</li>
            </ul>
        </article>
    );
}

export default EventoCard;
