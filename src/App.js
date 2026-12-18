import logo from './logo.svg';
import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router';
import Logindashboard from './Components/Logindashboard';
import Registerdashboard from './Components/Registerdashboard';
import Add_medicien_dashboard from './Components/Add_medicien_dashboard';
import Complain_dashboard from './Components/Complain_dashboard';
import Doctordashboard from './Components/Doctordashboard';
import Order_place_dashboard from './Components/Order_place_dashboard';
import Reply_complain_dashboard from './Components/Reply_complain_dashboard';
import View_complain_dashboard from './Components/View_complian_dashboard';
import View_medicien_dashboard from './Components/View_medicien_dashboard';
import View_orders_dashboard from './Components/View_orders_dashboard';
import View_reply from './Components/View_reply';
import Dashboard from './Components/Dashboard';


function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Dashboard/>}></Route>
         <Route path="/login" element={<Logindashboard/>}></Route>
         <Route path="/register" element={<Registerdashboard/>}></Route>
         <Route path="/addmediciendashboard" element={<Add_medicien_dashboard/>}></Route>
         <Route path="/complaindashboard" element={<Complain_dashboard/>}></Route>
         <Route path="/doctordashboard" element={<Doctordashboard/>}></Route>
         <Route path="/orderplacedashboard" element={<Order_place_dashboard/>}></Route>
         <Route path="/replycomplaindashboard" element={<Reply_complain_dashboard/>}></Route>
         <Route path="/viewcomplaindashboard" element={<View_complain_dashboard/>}></Route>
         <Route path="/viewmediciendashboard" element={<View_medicien_dashboard/>}></Route>
         <Route path="/viewordersdashboard" element={<View_orders_dashboard/>}></Route>
         <Route path="/viewreply" element={<View_reply/>}></Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
