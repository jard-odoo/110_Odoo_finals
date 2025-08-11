import logo from './logo.svg';
import Login from './routes/login/Login';
import Register from './routes/signup/Register';
import Navigation from './routes/navigation/navigation'
import { Routes, Route, Outlet } from 'react-router-dom';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path='/' element={<Navigation />}>
          {/* <Route index element={<Home />} /> */}
          <Route path='sign-in' element={<Login />} />
          <Route path='register' element={<Register />} />
          {/* <Route path='item/add' element={<NewItemPage />} /> */}
          {/* <Route path='item/:itemId' element={<ItemPage />} /> */}
      </Route>
    </Routes>
  );
}

export default App;
