import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { SnackbarProvider } from "notistack"
import { BUDGET_ROUTES } from "./constants/routes"
import Home from "./pages/Home/Home"
import Dashboard from "./pages/Dashboard/Dashboard"
import Navbar from "./components/Navbar/Navbar"

function App() {
  return (
    <SnackbarProvider maxSnack={3}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path={BUDGET_ROUTES.HOME} element={<Home />} />
          <Route path={BUDGET_ROUTES.DASHBOARD} element={<Dashboard />} />
        </Routes>
      </BrowserRouter>
    </SnackbarProvider>
  )
}

export default App
