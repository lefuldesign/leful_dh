import { Link } from '@/lib/legacy-router';
import { useAuth } from '@/lib/auth-context';

function Navbar() {
  const { user, loading, signOut } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top" style={{ backgroundColor: 'rgba(51, 51, 51, 1)' }}>
      <div className="container-fluid container">
        <Link className="navbar-brand" style={{ color: '#FFFFFF' }} to="/">
          <img 
            src="https://uycxgjzhawzvblaqlpdc.supabase.co/storage/v1/object/public/img/Marca_LeFul0.png"
            alt="Identidade visual da LeFul Design House" 
            width="50" 
            height="50" 
            className="d-inline-block align-text-center me-3" 
            title="Identidade Visual da LeFul Design House"
          />
          <strong className="me-md-3 text-center" title="Bem Vindo! Somos a LeFul Design House">LeFul Design House</strong>
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Abrir ou fechar o menu de navegação">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mt-3 mb-2 mb-lg-3">
            <li className="nav-item">
              <Link className="nav-link active me-2" style={{ color: '#FFFFFF' }} to="/servicos" title="Acesse para conhecer nossos Serviços">Serviços</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active me-2" style={{ color: '#FFFFFF' }} to="/projetos" title="Confira os principais projetos desenvolvidos">Projetos</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active me-2" style={{ color: '#FFFFFF' }} to="/sobre" title="Conheça mais sobre nossa história e equipe">Sobre</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active me-2" style={{ color: '#FFFFFF' }} to="/academy" title="Saiba quais pesquisas estamos desenvolvendo">Academy</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link active" style={{ color: '#FFFFFF' }} to="/contato" title="Entre em contato para criarmos algo juntos!">Contato</Link>
            </li>
          </ul>

          <ul className="d-flex navbar-nav">
            {!loading && (user ? (
              <>
                <li className="nav-item">
                  <Link 
                    className="nav-link active me-2" 
                    style={{ color: '#FFFFFF' }} 
                    to="/perfil"
                    title="Acesse seu perfil"
                  >
                    Meu Perfil
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className="nav-link active me-2" 
                    style={{ color: '#FFFFFF' }} 
                    to="/admin"
                    title="Área administrativa"
                  >
                    Admin
                  </Link>
                </li>
                <li className="nav-item">
                  <button 
                    className="nav-link active" 
                    style={{ color: '#FFFFFF', background: 'none', border: 'none' }} 
                    onClick={handleLogout}
                    title="Sair da conta"
                  >
                    Sair
                  </button>
                </li>
              </>
            ) : (
              <li className="nav-item">
                <Link 
                  className="nav-link active" 
                  style={{ color: '#FFFFFF' }} 
                  to="/auth" 
                  title="Acessar área administrativa"
                >
                  Login
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
