import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const location = useLocation()

  return (
    <header
      style={{
        backgroundColor: 'white',
        borderBottom: '2px solid #ccc',
        padding: '0.8rem 1rem',
        textAlign: 'center',
      }}
    >
      <h1 style={{ color: '#1a44c2', marginBottom: '0.3rem' }}>
        ⚙️ Administración de Libreria
      </h1>

      <nav style={{ marginTop: '0.3rem' }}>
        <Link
          to="/"
          style={{
            marginRight: '1rem',
            color: location.pathname === '/' ? '#1a44c2' : '#000',
            fontWeight: location.pathname === '/' ? 'bold' : 'normal',
            textDecoration: 'none',
          }}
        >
          📚 Lista de Libros
        </Link>

        <Link
          to="/add"
          style={{
            color: location.pathname === '/add' ? 'green' : '#000',
            fontWeight: location.pathname === '/add' ? 'bold' : 'normal',
            textDecoration: 'none',
          }}
        >
          ➕ Agregar Libro
        </Link>
      </nav>
    </header>
  )
}
