import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'

import Home from './books/Home'
import AddBook from './books/AddBook'
import EditBook from './books/EditBook'

export default function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddBook />} />
        <Route path="/edit/:id" element={<EditBook />} />
      </Routes>
    </div>
  )
}
