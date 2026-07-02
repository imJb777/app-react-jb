import { Outlet,Link } from "react-router-dom";
function Painel() {
  return (
    <div className="painel">
      <h2>Painel</h2>
      <nav>
        <Link to="/">Home</Link>
        <Link to="sobre">Sobre</Link>
        <Link to="contato">Contato</Link>
        <Link to="buscacep">Busca CEP</Link>
      </nav>
      <Outlet />
    </div>
  );
}
export { Painel };
