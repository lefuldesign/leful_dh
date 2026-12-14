import { Link } from '@/lib/legacy-router';

function Footer() {
  return (
    <footer style={{ padding: '3rem 0', background: '#0B6FA4' }}>
      <div className="container">
        <div>
          <ul className="nav justify-content-center border-bottom">
            <li className="nav-item"><Link to="/" className="nav-link px-2 text-white">Home</Link></li>
            <li className="nav-item"><Link to="/servicos" className="nav-link px-2 text-white">Serviços</Link></li>
            <li className="nav-item"><Link to="/projetos" className="nav-link px-2 text-white">Projetos</Link></li>
            <li className="nav-item"><Link to="/academy" className="nav-link px-2 text-white">Academy</Link></li>
            <li className="nav-item"><Link to="/contato" className="nav-link px-2 text-white">Contato</Link></li>
            <li className="nav-item"><Link to="/identidade-visual" className="nav-link px-2 text-white">Identidade Visual</Link></li>
            <li className="nav-item"><Link to="/politica" className="nav-link px-2 text-white">Privacidade</Link></li>
          </ul>
          <p className="text-center text-white mt-4">© LeFul · 
            <a href="https://www.leful.com.br" className="text-center text-white" style={{ textDecoration: 'none' }}>
              LeFul Design House</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;