import { useEffect } from "react";
import { deleteEtudiant, fetchEtudiants } from "../../Redux/slices/etudiantsSlice";
import type { AppDispatch, RootState } from "../../Redux";
import { useDispatch, useSelector } from "react-redux";
import { Inbox, Trash2, User } from "lucide-react";
import ModalUpdateE from "./ModalUpdateE";

const ListEtudiant = () => {
 const dispatch = useDispatch<AppDispatch>();

  const { etudiants, loading, error } = useSelector(
    (state: RootState) => state.etudiants);


   const { classes } = useSelector((state: RootState) => state.classes)

    // Charger les classes depuis la BD
   useEffect(() => {
    dispatch(fetchEtudiants());
  }, [dispatch]);

  //supprimer une classe
  const handleDelete = (id: number) => {
    const confirmDelete = window.confirm(
      "Voulez-vous vraiment supprimer cet étudiant ?",
    );

    if (!confirmDelete) return;

    dispatch(deleteEtudiant(id));
  };

  // Helper pour trouver le nom de la classe via son ID
  const getClassName = (id_classe: number) => {
    const classe = classes.find((c) => c.id_classe === id_classe);
    return classe ? classe.libelle : "Classe inconnue";
  };

  //gestion du Chargement
  if (loading) {
    return (
      <div className="flex justify-center items-center mt-10">
        <p className="text-gray-400 text-lg">Chargement...</p>
      </div>
    );
  }

  //gestion des Erreurs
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
    <div className="mt-10">
      {etudiants.length === 0 ? (
        <div className="flex flex-col items-center justify-center p-10 bg-slate-800 rounded-2xl border border-slate-700">
          <Inbox size={40} className="text-slate-600 mb-4" />
          <h2 className="text-xl font-bold text-white">Aucun étudiant</h2>
          <p className="text-gray-400">Inscrivez votre premier étudiant.</p>
        </div>
      ) : (
        
                    <div className="overflow-x-auto bg-slate-800 border border-slate-700 rounded-2xl">
  <table className="w-full text-left border-collapse">
    {/* En-tête du tableau */}
    <thead>
      <tr className="border-b border-slate-700 bg-slate-800/50">
        <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Étudiant</th>
        <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Genre</th>
        <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Date de naissance</th>
        <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">Classe</th>
        <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Actions</th>
      </tr>
    </thead>

    {/* Corps du tableau */}
    <tbody className="divide-y divide-slate-700">
      {etudiants.map((etudiant) => (
        <tr key={etudiant.id_etudiant} className="hover:bg-slate-700/30 transition-colors group">
          {/* Colonne Identité */}
          <td className="px-6 py-4">
            <div className="flex items-center gap-3">
              <div className={`flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-full border ${
                etudiant.genreE === 'M' 
                  ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' 
                  : 'bg-pink-500/10 border-pink-500/20 text-pink-400'
              }`}>
                <User size={18} />
              </div>
              <div>
                <div className="text-sm font-bold text-white capitalize">
                  {etudiant.nomE} {etudiant.prenomE}
                </div>
                <div className="text-xs text-gray-500">ETUDIANT #{etudiant.id_etudiant}</div>
              </div>
            </div>
          </td>

          {/* Colonne Genre */}
          <td className="px-6 py-4">
            <span className={`text-xs px-2 py-1 rounded-lg font-medium ${
              etudiant.genreE === 'M' ? 'bg-blue-500/10 text-blue-400' : 'bg-pink-500/10 text-pink-400'
            }`}>
              {etudiant.genreE === 'M' ? 'Masculin' : 'Féminin'}
            </span>
          </td>

          {/* Colonne Date */}
          <td className="px-6 py-4 text-sm text-gray-300">
            {new Date(etudiant.date_naissance).toLocaleDateString()}
          </td>

          {/* Colonne Classe */}
          <td className="px-6 py-4">
            <span className="text-sm text-blue-400 font-medium">
              {getClassName(etudiant.id_classe)}
            </span>
          </td>

          {/* Colonne Actions */}
          <td className="px-6 py-4 text-right">
            <div className="flex justify-end gap-2">
              <ModalUpdateE etudiant={etudiant} />
              <button
                onClick={() => handleDelete(etudiant.id_etudiant!)}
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

export default ListEtudiant




/** pour une version card
 * 
 * 
 * <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {etudiants.map((etudiant) => (
            <div key={etudiant.id_etudiant} className="bg-slate-800 border border-slate-700 rounded-2xl p-5 hover:border-slate-600 transition-all">
              
             
              <div className="flex items-center gap-4 mb-6">
                <div className={`flex items-center justify-center w-14 h-14 rounded-full border-2 ${etudiant.genreE === 'M' ? 'bg-blue-500/10 border-blue-500/30' : 'bg-pink-500/10 border-pink-500/30'}`}>
                  <User size={24} className={etudiant.genreE === 'M' ? 'text-blue-400' : 'text-pink-400'} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white capitalize">
                    {etudiant.prenomE} {etudiant.nomE}
                  </h3>
                  <span className="text-xs px-2 py-1 rounded-md bg-slate-700 text-gray-300">
                    ID #{etudiant.id_etudiant}
                  </span>
                </div>
              </div>

 */