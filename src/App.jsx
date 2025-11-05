import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router";
import RootLayout from "./layout/RootLayout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import CaseStudies from "./pages/CaseStudies";
import Industries from "./pages/Industries";
import Solutions from "./pages/Solutions";
import Retail from "./components/Retail";
import Media from "./components/Media";
import CyberSecurity from "./components/CyberSecurity";
import Infrastructure from "./components/Infrastructure";
import Cloud from "./components/Cloud";
import DataAnalytics from "./components/DataAnalytics";
import Page404 from "./pages/Page404";
import Technology from "./components/Technology";

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="case-studies" element={<CaseStudies />} />
        <Route path="industries" element={<Industries />}>
          <Route path="retail" element={<Retail />} />
          <Route path="media-entertainment" element={<Media />} />
          <Route path="technology" element={<Technology />} />
        </Route>
        <Route path="solutions" element={<Solutions />}>
          <Route path="cybersecurity" element={<CyberSecurity />} />
          <Route path="it-infrastructure" element={<Infrastructure />} />
          <Route path="cloud-services" element={<Cloud />} />
          <Route path="data-analytics" element={<DataAnalytics />} />
        </Route>
        <Route path="*" element={<Page404 />} />
      </Route>
    )
  );
  return <RouterProvider router={router} />;
};
export default App;
