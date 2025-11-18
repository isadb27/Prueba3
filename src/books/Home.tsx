import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '../store'
import { fetchBooks, deleteBook } from './BooksSlice'
import { Link } from 'react-router-dom'

export default function Home() {
  const dispatch = useDispatch<AppDispatch>()
  const { items, loading } = useSelector((state: RootState) => state.books)

  useEffect(() => {
    dispatch(fetchBooks())
  }, [dispatch])

  if (loading)
    return (
      <p style={{ textAlign: 'center', marginTop: '2rem', fontSize: '1.2rem' }}>
        Cargando libros...
      </p>
    )

  return (
    <div
      className="home-container"
      style={{
        width: '100%',
        padding: '2rem 3rem',
        boxSizing: 'border-box',
      }}
    >
      {/* Botón Agregar */}
      <div
        style={{
          textAlign: 'center',
          marginBottom: '2rem',
        }}
      >
        <Link
          to="/add"
          style={{
            backgroundColor: '#3b5bdb',
            color: 'white',
            padding: '0.8rem 1.5rem',
            borderRadius: '10px',
            textDecoration: 'none',
            fontWeight: 'bold',
            display: 'inline-block',
            fontSize: '1rem',
          }}
        >
          ➕ Agregar Libro
        </Link>
      </div>

     
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          backgroundColor: 'white',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
        }}
      >
        <thead>
          <tr style={{ backgroundColor: '#e9ecef' }}>
            <th style={{ padding: '14px' }}>Título</th>
            <th style={{ padding: '14px' }}>Autor</th>
            <th style={{ padding: '14px' }}>Año</th>
            <th style={{ padding: '14px' }}>Copias</th>
            <th style={{ padding: '14px' }}>Acciones</th>
          </tr>
        </thead>

        <tbody>
          {items.map((book) => (
            <tr key={book.id} style={{ borderBottom: '1px solid #dee2e6' }}>
              <td style={{ padding: '12px' }}>{book.title}</td>
              <td style={{ padding: '12px' }}>{book.author}</td>
              <td style={{ padding: '12px' }}>{book.publication_year}</td>
              <td style={{ padding: '12px' }}>{book.copies_in_stock}</td>

              <td
                className="actions"
                style={{
                  padding: '12px',
                  display: 'flex',
                  gap: '12px',
                  justifyContent: 'center',
                }}
              >
                {/* Editar */}
                <Link
                  to={`/edit/${book.id}`}
                  style={{
                    backgroundColor: '#4dabf7',
                    color: 'white',
                    padding: '7px 14px',
                    borderRadius: '8px',
                    textDecoration: 'none',
                    fontSize: '.9rem',
                  }}
                >
                  Editar
                </Link>

                {/* Eliminar */}
                <button
                  onClick={() => dispatch(deleteBook(book.id!))}
                  style={{
                    backgroundColor: '#fa5252',
                    color: 'white',
                    padding: '7px 14px',
                    border: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '.9rem',
                  }}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
