import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createBook } from './BooksSlice'
import type { AppDispatch } from '../store'
import { useNavigate } from 'react-router-dom'

export default function AddBook() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()

  const [form, setForm] = useState({ title: '', author: '', copies_in_stock: 0, publication_year: new Date().getFullYear() })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: name === 'copies_in_stock' || name === 'publication_year' ? Number(value) : value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.title || !form.author) { alert('Completa todos los campos'); return }
    if (form.copies_in_stock < 0 || form.publication_year < 0) { alert('Valores no pueden ser negativos'); return }
    dispatch(createBook(form))
    navigate('/')
  }

  const inputStyle: React.CSSProperties = { width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ccc' }

  return (
    <div style={{ width: '100vw', minHeight: 'calc(100vh - 100px)', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem 0' }}>
      <div style={{ width: '90%', maxWidth: 500, background: '#fff', padding: 24, borderRadius: 12 }}>
        <h2 style={{ textAlign: 'center' }}>➕ Añadir libro</h2>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <label> Título <input name="title" value={form.title} onChange={handleChange} style={inputStyle} /></label>
          <label> Autor <input name="author" value={form.author} onChange={handleChange} style={inputStyle} /></label>
          <label> Copias en stock <input name="copies_in_stock" type="number" value={form.copies_in_stock} onChange={handleChange} style={inputStyle} /></label>
          <label> Año publicación <input name="publication_year" type="number" value={form.publication_year} onChange={handleChange} style={inputStyle} /></label>
          <button type="submit" style={{ background: 'green', color: '#fff', padding: 10, border: 'none', borderRadius: 8 }}>Guardar</button>
        </form>
      </div>
    </div>
  )
}
