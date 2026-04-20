import { BookOpen } from "lucide-react"
import ModalM from "../components/matiere/ModalM"
import ListMatiere from "../components/matiere/ListMatiere"
import { useSelector } from "react-redux";
import type { RootState } from "../Redux";

function MatiereP() {
  const matieres = useSelector(
    (state: RootState) => state.matieres.matieres
  );
  return (
     <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-violet-200 border border-violet-500">
            <BookOpen size={20} className="text-violet-400" />
          </div>

           <div>
            <h1 className="text-3xl font-bold">Matieres</h1>
            <p className="font-semibold text-gray-600">
              {matieres.length} Matiere(s) enregistrée(s)
            </p>
          </div>
        </div>
        <ModalM />
      </div>
 <ListMatiere/>   
 </div>
  )
}

export default MatiereP