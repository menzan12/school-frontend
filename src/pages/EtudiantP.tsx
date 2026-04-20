import {   GraduationCap } from "lucide-react"
import ModalE from "../components/etudiants/ModalE"
import ListEtudiant from "../components/etudiants/ListEtudiant"
import { useSelector } from "react-redux";
import type { RootState } from "../Redux";

function EtudiantP() {

  const etudiants = useSelector(
    (state: RootState) => state.etudiants.etudiants
  );
  return (
    <div>
      <div className="flex justify-between">
 <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-yellow-200 border border-slate-700">
        <GraduationCap size={22} className="text-yellow-500" />
      </div>
        <div>
          <h1 className="text-3xl font-bold">Etudiants</h1>
          <p className="font-semibold text-gray-600">
            {etudiants.length} classe(s) enregistrée(s)
          </p>
        </div>
        
      </div>
      <ModalE />
      </div>
      <ListEtudiant/>
</div>
  )
}

export default EtudiantP