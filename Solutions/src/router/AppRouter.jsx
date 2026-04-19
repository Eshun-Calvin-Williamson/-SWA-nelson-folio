import {
  Route,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";
import App from "../App";
import HomePage from "../pages/HomePage";
import ContactPage from "../pages/ContactPage";
import SolutionPage from "../pages/SolutionPage";



const AppRouter = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route index path="/" element={<HomePage />} />
      <Route path="/contact" element={<ContactPage/>}/>
      <Route path="/solution" element={<SolutionPage/>}/>
    </Route>
  )
);

export default AppRouter;