import { BrowserRouter } from "react-router-dom";
import Header from "./components/Header/header";
// import Home from "./pages/Home/home";
import Footer from "./components/Footer/footer";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <main>
        <AppRoutes />
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;