import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../Redux";
import { useEffect } from "react";
import {
  deleteProfesseur,
  fetchProfesseurs,
} from "../../Redux/slices/professeurSlice";
import {
  BookOpen,
  Inbox,
  Trash2,
  UserCheck,
  LayoutGrid, // Icône pour les classes
} from "lucide-react";
import ModalUpdateP from "./ModalUpdateP";
import ModalAssignC from "./ModalAssignC";

const ListProfesseur = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { professeurs, loading, error } = useSelector(
    (state: RootState) => state.professeurs,
  );

  useEffect(() => {
    dispatch(fetchProfesseurs());
  }, [dispatch]);

  const handleDelete = async (id: number) => {
    if (window.confirm("Voulez-vous vraiment supprimer ce professeur ?")) {
      try {
        await dispatch(deleteProfesseur(id)).unwrap();
      } catch (err) {
        console.error("Erreur de suppression:", err);
      }
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-10">
        <span className="loading loading-spinner loading-lg text-blue-500"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center mt-10 px-4">
        <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-xl max-w-md text-center">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10 px-4 pb-10">
      {professeurs.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-10 bg-slate-800 rounded-2xl border border-slate-700">
          <Inbox size={48} className="text-slate-600 mb-4" />
          <h2 className="text-xl font-bold text-white">Aucun professeur</h2>
          <p className="text-gray-400 mt-1">
            Ajoutez votre premier professeur pour commencer.
          </p>
        </div>
      ) : (
        <div className="w-full bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="text-left w-full border-collapse">
              <thead>
                <tr className="border-b border-slate-700 bg-slate-800/50">
                  <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Professeur
                  </th>
                  <th className="py-4 px-6 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Spécialité
                  </th>
                  {/* NOUVELLE COLONNE */}
                  <th className="py-4 px-6 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Classes
                  </th>
                  <th className="py-4 px-6 text-center text-xs font-semibold text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {professeurs.map((prof, index) => (
                  <tr
                    key={prof.id_professeur}
                    className="hover:bg-slate-700/30 transition-colors group"
                  >
                    {/* Identité */}
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex items-center justify-center w-10 h-10 rounded-full border transition-colors ${
                            index % 2 === 0
                              ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                              : "bg-blue-500/10 border-blue-500/20 text-blue-400"
                          }`}
                        >
                          <UserCheck size={18} />
                        </div>
                        <div>
                          <p className="font-bold text-white">
                            {prof.nomP} {prof.prenomP}
                          </p>
                          <p className="text-xs text-gray-500">
                            ID: #{prof.id_professeur}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Spécialité */}
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-2 max-w-[200px]">
                        {prof.matieres && prof.matieres.length > 0 ? (
                          prof.matieres.map((m) => (
                            <span
                              key={m.id_matiere}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-green-500/5 border border-green-500/10 text-[10px] font-bold text-green-400/90"
                            >
                              <BookOpen size={10} />
                              {m.nomM}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-600 italic">Aucune matière</span>
                        )}
                      </div>
                    </td>

                    {/* NOUVELLE CELLULE : CLASSES ASSIGNÉES */}
                    <td className="py-4 px-6">
                      <div className="flex flex-wrap gap-2 max-w-[200px]">
                        {prof.classes && prof.classes.length > 0 ? (
                          prof.classes.map((c) => (
                            <span
                              key={c.id_classe}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-500/5 border border-blue-500/10 text-[10px] font-bold text-blue-400/90"
                            >
                              <LayoutGrid size={10} />
                              {c.libelle}
                            </span>
                          ))
                        ) : (
                          <span className="text-[10px] text-slate-600 italic">Non assigné</span>
                        )}
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-center gap-3">
                        <ModalAssignC professeur={prof} />
                        <ModalUpdateP professeur={prof} />
                        <button
                          onClick={() => handleDelete(prof.id_professeur!)}
                          className="p-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all group"
                          title="Supprimer le professeur"
                        >
                          <Trash2
                            size={18}
                            className="group-hover:scale-110 transition-transform"
                          />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default ListProfesseur;