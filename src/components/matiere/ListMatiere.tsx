import { useDispatch, useSelector } from "react-redux";
import {
  deleteMatiere,
  fetchMatieres,
  selectMatieres,
  selectMatieresLoading,
} from "../../Redux/slices/matiereSlice";
import { useEffect } from "react";
import type { AppDispatch } from "../../Redux";
import { BookOpen, Inbox, Trash2 } from "lucide-react";
import ModalUpdateM from "./ModalUpdateM";

const ListMatiere = () => {
  const dispatch = useDispatch<AppDispatch>();

  const matieres = useSelector(selectMatieres);
  const loading = useSelector(selectMatieresLoading);

  useEffect(() => {
    dispatch(fetchMatieres());
  }, [dispatch]);

  const handleDelete = (id: number) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette matière ?")) {
      dispatch(deleteMatiere(id));
    }
  };

  if (loading && matieres.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-red-500"></span>
      </div>
    );
  }

  return (
    <div className="w-full mt-15">
      {matieres.length === 0 ? (
        <div className="flex items-center justify-center mt-10 p-10">
          <div className="bg-slate-800 p-4 rounded-2xl border border-slate-800 w-[400px] h-[320px]">
            <div className="flex flex-col justify-center items-center gap-5 mt-16">
              <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-slate-700 border border-slate-700">
                <Inbox size={22} className="text-slate-500" />
              </div>

              <div className="text-center">
                <h2 className="text-xl font-bold text-white">Aucune classe</h2>
                <p className="text-sm mt-3 text-gray-400">
                  Commencez par créer une classe.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto bg-slate-800 border border-slate-700 rounded-2xl">
          <table className=" w-full  text-left border-collapse">
            {/* Table Head */}
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/50">
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                  Libellé
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-center">
                  Coefficient
                </th>
                <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-center">
                  Actions
                </th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="divide-y divide-slate-700">
              {matieres.map((matiere,index) => (
                <tr
                  key={matiere.id_matiere}
                  className="hover:bg-slate-700/30 transition-colors group"
                >
                  <td className="py-4 px-6  text-xs font-bold text-slate-500">
                    #{matiere.id_matiere}
                  </td>
               <td className="py-4 px-6">
  <div className="flex items-center gap-3">
    
    <div className={`flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
      index % 2 === 0 
        ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' 
        : 'bg-red-500/10 border-red-500/20 text-red-400'
    }`}>
      <BookOpen size={18} />
    </div>

    
    <span className="font-semibold text-white">
      {matiere.nomM}
    </span>
  </div>
</td>
                  <td className="py-4 px-6 text-center">
                    <span className="px-3 py-1 rounded-full font-semibold bg-slate-800 border border-slate-700 text-sm">
                      x {matiere.coefficientM}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2">
                      <ModalUpdateM matiere={matiere} />
                      <button
                        onClick={() => handleDelete(matiere.id_matiere!)}
                        className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all"
                        title="Supprimer"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ListMatiere;
