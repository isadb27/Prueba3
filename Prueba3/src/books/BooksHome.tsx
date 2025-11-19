import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchBooks, deleteBook } from './BooksSlice'
import type { RootState, AppDispatch } from '../store'
import { Link } from 'react-router-dom'

export default function BooksHome() {
  const dispatch = useDispatch<AppDispatch>()
  const { items, loading } = useSelector((s: RootState) => s.books)

  useEffect(() => {
    dispatch(fetchBooks())
  }, [dispatch])

  const handleDelete = (id: string | number) => {
    if (confirm('¿Seguro que quieres eliminar este libro?')) dispatch(deleteBook(id))
  }

  if (loading) return <p style={{ textAlign: 'center' }}>Cargando libros...</p>

  return (
    <div style={{
      width: '100vw',
      minHeight: 'calc(100vh - 100px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '2rem 0',
      boxSizing: 'border-box'
    }}>
      <div style={{ width: '90%', maxWidth: 1100, background: '#fff', padding: 24, borderRadius: 12 }}>
        <h2 style={{ textAlign: 'center' }}>📚 Libros</h2>
        <div style={{ textAlign: 'right', marginBottom: 12 }}>
          <Link to="/add"><button style={btnPrimary}>➕ Añadir libro</button></Link>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f0f0f0' }}>
              <th style={th}>Título</th>
              <th style={th}>Autor</th>
              <th style={th}>Copias</th>
              <th style={th}>Año</th>
              <th style={th}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map((b) => (
              <tr key={String(b.id)} style={{ borderBottom: '1px solid #eee' }}>
                <td style={td}>{b.title}</td>
                <td style={td}>{b.author}</td>
                <td style={td}>{b.copies_in_stock}</td>
                <td style={td}>{b.publication_year}</td>
                <td style={{ ...td, whiteSpace: 'nowrap' }}>
                  <Link to={`/edit/${b.id}`}><button style={btnBlue}>✏️</button></Link>
                  <button onClick={() => handleDelete(b.id!)} style={btnRed}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const th: React.CSSProperties = { textAlign: 'left', padding: '10px', fontWeight: 700 }
const td: React.CSSProperties = { padding: '10px', verticalAlign: 'top' }
const btnPrimary: React.CSSProperties = { background: 'green', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: 6 }
const btnBlue: React.CSSProperties = { background: '#3b5bdb', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: 6, marginRight: 8 }
const btnRed: React.CSSProperties = { background: 'crimson', color: '#fff', border: 'none', padding: '6px 10px', borderRadius: 6 }
