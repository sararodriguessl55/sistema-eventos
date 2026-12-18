function Rodape({ projeto, dupla }) {
    return (
        <footer className="rodape">
            <div className="container">
                <p>{projeto} — {dupla}</p>
            </div>
        </footer>
    );
}

export default Rodape;
