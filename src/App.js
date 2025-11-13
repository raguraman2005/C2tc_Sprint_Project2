import Header from './components/header';
import Footer from './components/footer';
import AddUser from './components/addUser';
import ListUser from './components/listUser';
import UpdateStduent from './components/updateUser';
import { BrowserRouter, Routes, Route} from 'react-router-dom';
function App() {
  return (
    <BrowserRouter>
    <Header/>
    <Routes>
        <Route path="/" element={<ListUser />} />
        <Route path="/add" element={<AddUser />} />
        <Route path="/update/:id" element={<UpdateStduent />} />
      </Routes>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;
