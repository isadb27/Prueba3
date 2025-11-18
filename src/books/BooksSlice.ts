import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { axiosInstance } from '../api/axiosInstance'

export interface Book {
  id?: string | number
  title: string
  author: string
  copies_in_stock: number
  publication_year: number
  created_at?: string
}

// THUNKS (CRUD)

// FETCH
export const fetchBooks = createAsyncThunk('books/fetchBooks', async () => {
  const res = await axiosInstance.get<Book[]>('books?select=*&order=id.desc')
  return res.data
})

// CREATE
export const createBook = createAsyncThunk(
  'books/createBook',
  async (newBook: Omit<Book, 'id' | 'created_at'>) => {
    const res = await axiosInstance.post<Book[]>('books', newBook)
    return res.data[0]
  }
)

// UPDATE
export const updateBook = createAsyncThunk('books/updateBook', async (book: Book) => {
  const res = await axiosInstance.put<Book[]>(`books?id=eq.${book.id}`, book)
  return res.data[0]
})

// DELETE
export const deleteBook = createAsyncThunk('books/deleteBook', async (id: string | number) => {
  await axiosInstance.delete(`books?id=eq.${id}`)
  return id
})

// SLICE
interface BooksState {
  items: Book[]
  loading: boolean
  error: string | null
}

const initialState: BooksState = {
  items: [],
  loading: false,
  error: null,
}

const booksSlice = createSlice({
  name: 'books',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBooks.pending, (state) => {
        state.loading = true
      })
      .addCase(fetchBooks.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
      })
      .addCase(fetchBooks.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Error al obtener libros'
      })
      .addCase(createBook.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(updateBook.fulfilled, (state, action) => {
        const idx = state.items.findIndex((b) => String(b.id) === String(action.payload.id))
        if (idx !== -1) state.items[idx] = action.payload
      })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.items = state.items.filter((b) => String(b.id) !== String(action.payload))
      })
  },
})

export default booksSlice.reducer
