import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./Redux/index.ts";
import Layout from "./components/ui/Layout.tsx";



import ClasseP from "./pages/ClasseP.tsx";
import DashboardP from "./pages/DashboardP.tsx";
import EtudiantP from "./pages/EtudiantP.tsx";
import ProfesseurP from "./pages/ProfesseurP.tsx";
import MatiereP from "./pages/MatiereP.tsx";
import DetailClasse from "./components/classes/DetailClasse.tsx";
import GestionNotes from "./pages/GestionNotes.tsx";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<DashboardP />} />
            <Route path="/classes" element={<ClasseP />} />
            <Route path="/classes/:id" element={<DetailClasse />} />
            <Route path="/etudiants" element={<EtudiantP />} />
            <Route path="/matieres" element={<MatiereP />} />
             <Route path="/professeurs" element={<ProfesseurP />} />
             <Route path="/classes/:id/notes" element={<GestionNotes />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </Provider>
  );
}

//<Route path="/etudiants/:id/bulletin" element={<BulletinPage />} />
export default App;