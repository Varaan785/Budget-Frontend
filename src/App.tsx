import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { SnackbarProvider } from 'notistack'
import { BUDGET_ROUTES } from "./constants/routes"
import Home from "./page/Home/Home"
import Dashboard from "./page/Dashboard/Dashboard"

function App()  {
  return (
  <SnackbarProvider maxSnack={3}>
  <BrowserRouter>
    <Routes>
      <Route path={BUDGET_ROUTES.HOME} element={<Home />} />
      <Route path={BUDGET_ROUTES.DASHBOARD} element={<Dashboard />} />
    </Routes>
  </BrowserRouter>
  </SnackbarProvider>
  )
}



export default App
