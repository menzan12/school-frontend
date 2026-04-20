import { Inbox, Trash2, Users, Eye } from "lucide-react"; // Import de Eye pour l'icône détail
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../Redux";
import { deleteClasse, fetchClasses } from "../../Redux/slices/classesSlice";
import ModalUpdateC from "./ModalUpdateC";
import { useEffect } from "react";
import { Link } from "react-router-dom"; // Import indispensable pour la navigation

const ListClasse = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { classes, loading, error } = useSelector(
    (state: RootState) => state.classes,
  );

  useEffect(() => {
    dispatch(fetchClasses());
  }, [dispatch]);

  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Voulez-vous vraiment supprimer cette classe ?",
    );
    if (!confirmDelete) return;
    dispatch(deleteClasse(id));
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center mt-10">
        <span className="loading loading-spinner loading-md text-blue-500 mr-2"></span>
        <p className="text-gray-400 text-lg">Chargement des classes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center mt-10">
        <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-xl">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div>
      {classes.length === 0 ? (
        <div className="flex items-center justify-center mt-10 p-10">
          <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 w-[400px] h-[320px]">
            <div className="flex flex-col justify-center items-center gap-5 mt-16">
              <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-slate-700 border border-slate-600">
                <Inbox size={22} className="text-slate-500" />
              </div>
              <div className="text-center">
                <h2 className="text-xl font-bold text-white">Aucune classe</h2>
                <p className="text-sm mt-3 text-gray-400">Commencez par créer une classe.</p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
          {classes.map((classe) => (
            <div
              key={classe.id_classe}
              className="bg-slate-800 border border-slate-700 rounded-3xl p-6 hover:border-blue-500/50 transition-all group"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-500/20 transition-colors">
                    <Users size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {classe.libelle}
                    </h2>
                    <p className="text-xs text-gray-500 font-mono tracking-widest uppercase">
                      ID: {classe.id_classe}
                    </p>
                  </div>
                </div>
              </div>

              {/* Contenu - Infos rapides */}
              <div className="bg-slate-900/40 rounded-2xl p-4 mb-6 border border-slate-700/50">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Capacité</span>
                  <span className="text-white font-bold">{classe.capacite_max} étudiants</span>
                </div>
              </div>

              {/* Footer - Actions */}
              <div className="grid grid-cols-2 gap-3">
                {/* Bouton Voir Détails (Ajouté) */}
                <Link
                  to={`/classes/${classe.id_classe}`}
                  className="col-span-2 flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20 transition-all"
                >
                  <Eye size={18} />
                  Voir le détail
                </Link>

                {/* Modifier */}
                <ModalUpdateC classe={classe} />

                {/* Supprimer */}
                <button
                  onClick={() => handleDelete(classe.id_classe!)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ListClasse;