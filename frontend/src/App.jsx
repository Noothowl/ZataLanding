import { BrowserRouter, Routes, Route } from "react-router-dom";
import {AuthProvider} from "./context/AuthProvider";
import {ProtectedRoute} from "./components/protectedRoute";

import { ChatWidget } from "./components/ChatWidget";
import { ManagerDashboard } from "./components/managerDashboard";
import { AdminDashboard } from "./components/adminDashboard";
import ProductDetail from "./components/products/ProductDetail";
import LandingPage from "./pages/Landingpage";
import LoginPage from "./pages/LoginPage";
//import { NavBar } from "./components/navBar";
import DashboardPage from "./pages/DashboardPage";
import AboutUs from "./components/LandingPage/AboutUs";
import  NavBar  from "./components/nuevonavBar";
import Footer from "./components/footer";
import Cotizar from "./components/LandingPage/cotizar";
import AudienceSegments from "./components/audience/audiencePage";
import Contacto from "./components/LandingPage/contact";

function App() {
  return (

    <AuthProvider>
      
      <BrowserRouter>
       {/*<ChatWidget/>*/}
        <NavBar/>
          <Routes>
            <Route path="/" element={<LandingPage/>} />
            <Route path="/login" element={<LoginPage/>} />
            <Route path="/producto/:id" element={<ProductDetail/>} />
            <Route path="/nosotros" element={<AboutUs/>} />
            <Route path="/cotizar/:id" element={<Cotizar/>} />
            <Route path="/beneficios/:sector" element={<AudienceSegments/>} />
            <Route path="/contacto" element={<Contacto/>} />
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<DashboardPage/>} />
            </Route>
          </Routes>
          <Footer/>
      </BrowserRouter>
    </AuthProvider>
    
    
  );
}

export default App;
