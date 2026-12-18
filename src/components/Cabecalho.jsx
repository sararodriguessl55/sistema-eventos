function Cabecalho({ titulo, subtitulo }) {
    return (
        <header className="cabecalho">
            <div className="container">
                <span className="selo">Agenda Oficial</span>
                <h1>{titulo}</h1>
                <p>{subtitulo}</p>
            </div>
        </header>
    );
}

export default Cabecalho;
