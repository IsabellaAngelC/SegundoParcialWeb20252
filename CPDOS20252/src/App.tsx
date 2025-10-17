import './App.css'
import AddComment from './components/AddComment';
import CommentList from './components/CommentList';
import EditComments from './components/EditComment';
import FavoriteComments from './components/FavoriteComments';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {

  return (
    
      <Router>
        <Routes>
        <Route path="/" element ={<CommentList />} />
        <Route path="/add" element ={<AddComment />} />
        <Route path="/favorites" element ={<FavoriteComments />} />
        <Route path="/edit/:id" element ={<EditComments />} />
        </Routes>
      </Router>
    
  )
}

export default App
