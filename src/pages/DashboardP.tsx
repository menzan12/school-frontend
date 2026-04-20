import {
  BookOpen,
  GraduationCap,
  LayoutDashboard,
  School,
  Users,
} from "lucide-react";
import { useSelector } from "react-redux";
import type { RootState } from "../Redux";

function DashboardP() {
  const classes = useSelector((state: RootState) => state.classes.classes);

  const etudiants = useSelector(
    (state: RootState) => state.etudiants.etudiants,
  );

  const matieres = useSelector((state: RootState) => state.matieres.matieres);
  const professeurs = useSelector(
    (state: RootState) => state.professeurs.professeurs,
  );
  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-red-200 border border-red-500">
          <LayoutDashboard size={20} className="text-red-400" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Tableau de bord</h1>
          <p className="font-semibold text-gray-600">
            Vue d'ensemble de l'établissement
          </p>
        </div>
      </div>
      {/* CARD*/}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
        {/* Classes */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-slate-600 transition-all">
          <div className="flex justify-center items-center h-full gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-200 border border-slate-700">
              <School size={22} className="text-blue-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">{classes.length}</h2>
              <p className="text-sm text-gray-400">Classes</p>
            </div>
          </div>
        </div>
        {/* Étudiants */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-slate-600 transition-all">
          <div className="flex justify-center items-center h-full gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-yellow-200 border border-slate-700">
              <GraduationCap size={22} className="text-yellow-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {etudiants.length}
              </h2>
              <p className="text-sm text-gray-400">Étudiants</p>
            </div>
          </div>
        </div>
        {/* Professeur */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-slate-600 transition-all">
          <div className="flex justify-center items-center h-full gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-green-200 border border-slate-700">
              <Users size={22} className="text-green-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {professeurs.length}
              </h2>
              <p className="text-sm text-gray-400">Professeurs</p>
            </div>
          </div>
        </div>
        {/* Matiere */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-slate-600 transition-all">
          <div className="flex justify-center items-center h-full gap-4">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-violet-200 border border-slate-700">
              <BookOpen size={22} className="text-violet-500" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {matieres.length}
              </h2>
              <p className="text-sm text-gray-400">Matière</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardP;
