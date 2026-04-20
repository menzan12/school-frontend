import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { 
  Users, 
  GraduationCap, 
  ChevronLeft, 
  UserCheck, 
  BookOpen, 
  ClipboardList, // Import de l'icône pour les notes
  User as UserIcon
} from "lucide-react";
import type { AppDispatch } from "../../Redux";
import { 
  clearCurrentClasse, 
  fetchClasseById, 
  selectClassesError, 
  selectClassesLoading, 
  selectCurrentClasse 
} from "../../Redux/slices/classesSlice";

const DetailClasse = () => {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const currentClasse = useSelector(selectCurrentClasse);
  const loading = useSelector(selectClassesLoading);
  const error = useSelector(selectClassesError);

  useEffect(() => {
    if (id) {
      dispatch(fetchClasseById(Number(id)));
    }

    return () => {
      dispatch(clearCurrentClasse());
    };
  }, [id, dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-spinner loading-lg text-blue-500"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 text-center text-red-400 bg-red-500/10 border border-red-500/20 rounded-2xl mx-4 mt-10">
        {error}
      </div>
    );
  }

  if (!currentClasse) return null;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Header avec Navigation */}
      <div className="flex flex-col gap-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors w-fit"
        >
          <ChevronLeft size={20} /> Retour à la liste
        </button>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-black text-white flex items-center gap-3">
              <GraduationCap className="text-blue-500" size={40} />
              {currentClasse.libelle}
            </h1>
            <p className="text-slate-400 mt-2 flex items-center gap-2">
              Capacité maximale : <span className="text-white font-semibold">{currentClasse.capacite_max} places</span>
            </p>
          </div>

          {/* BOUTON GESTION DES NOTES */}
          <button 
            onClick={() => navigate(`/classes/${id}/notes`)}
            className="flex flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 hover:bg-violet-500/20 transition-all"
          >
            <ClipboardList size={20} className="group-hover:scale-110 transition-transform" />
            Gérer les notes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* COLONNE 1 : ÉTUDIANTS */}
        <section className="bg-slate-800/50 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-sm">
          <div className="p-6 border-b border-slate-700 bg-slate-800/80 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
              <Users className="text-emerald-400" size={24} />
              Étudiants
            </h2>
            <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20">
              {currentClasse.etudiants?.length || 0} Inscrits
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-900/30 text-slate-500 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-6 py-4">Nom & Prénom</th>
                  <th className="px-6 py-4">Genre</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {currentClasse.etudiants?.map((etudiant) => (
                  <tr key={etudiant.id_etudiant} className="hover:bg-slate-700/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-slate-400 group-hover:bg-blue-500/20 group-hover:text-blue-400 transition-colors">
                          <UserIcon size={16} />
                        </div>
                        <span className="text-white font-medium capitalize">
                          {etudiant.nomE} {etudiant.prenomE}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                        etudiant.genreE === 'M' ? 'text-blue-400 bg-blue-400/10' : 'text-pink-400 bg-pink-400/10'
                      }`}>
                        {etudiant.genreE}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => navigate(`/etudiants/${etudiant.id_etudiant}/bulletin`)}
                        className="text-slate-500 hover:text-white text-xs underline decoration-slate-700 underline-offset-4"
                      >
                        Voir bulletin
                      </button>
                    </td>
                  </tr>
                ))}
                {(!currentClasse.etudiants || currentClasse.etudiants.length === 0) && (
                  <tr>
                    <td colSpan={3} className="px-6 py-10 text-center text-slate-500 italic">
                      Aucun étudiant dans cette classe
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* COLONNE 2 : PROFESSEURS */}
        <section className="bg-slate-800/50 border border-slate-700 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-sm">
          <div className="p-6 border-b border-slate-700 bg-slate-800/80 flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-3">
              <UserCheck className="text-blue-400" size={24} />
              Enseignants
            </h2>
            <span className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-xs font-bold border border-blue-500/20">
              {currentClasse.professeurs?.length || 0} Assignés
            </span>
          </div>

          <div className="p-6 grid gap-4">
            {currentClasse.professeurs?.map((prof) => (
              <div 
                key={prof.id_professeur} 
                className="flex items-start justify-between p-4 rounded-2xl bg-slate-900/40 border border-slate-700 group hover:border-blue-500/30 transition-all shadow-sm"
              >
                <div className="space-y-1">
                  <p className="text-white font-bold group-hover:text-blue-400 transition-colors capitalize">
                    {prof.nomP} {prof.prenomP}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {prof.matieres && prof.matieres.length > 0 ? (
                      prof.matieres.map((m) => (
                        <span key={m.id_matiere} className="flex items-center gap-1 text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                          <BookOpen size={10} /> {m.nomM}
                        </span>
                      ))
                    ) : (
                      <span className="text-[10px] text-slate-500 italic">Matières non spécifiées</span>
                    )}
                  </div>
                </div>
                <div className="p-2 rounded-full bg-slate-800 text-slate-500">
                  <UserCheck size={16} />
                </div>
              </div>
            ))}
            {(!currentClasse.professeurs || currentClasse.professeurs.length === 0) && (
              <div className="text-center py-10">
                <p className="text-slate-500 italic">Aucun professeur assigné</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DetailClasse;