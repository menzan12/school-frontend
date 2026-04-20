import { Users } from "lucide-react"
import ModalP from "../components/professeurs/ModalP"
import ListProfesseur from "../components/professeurs/ListProfesseur"
import { useSelector } from "react-redux";
import type { RootState } from "../Redux";

function ProfesseurP() {
  const professeurs = useSelector(
    (state: RootState) => state.professeurs.professeurs,
  );
  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green-200 border border-green-500">
            <Users size={20} className="text-green-400" />
          </div>

           <div>
            <h1 className="text-3xl font-bold">Professeur</h1>
            <p className="font-semibold text-gray-600">
              {professeurs.length} Professeur(s) enregistrée(s)
            </p>
          </div>
        </div>
 <ModalP />
      </div>
     <ListProfesseur/>
 </div>
  )
}

export default ProfesseurP

  