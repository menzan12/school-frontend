import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { ChevronLeft, Save, ClipboardList, AlertCircle, CheckCircle2 } from "lucide-react";
import type { AppDispatch, RootState } from "../Redux";
import { fetchClasseById, selectCurrentClasse } from "../Redux/slices/classesSlice";
import { addNotes, clearNotesState } from "../Redux/slices/notesSlice";
import { fetchMatieres } from "../Redux/slices/matiereSlice";
import type { INote } from "../zod";


const GestionNotes = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Sélecteurs Redux
  const currentClasse = useSelector(selectCurrentClasse);
  const matieres = useSelector((state: RootState) => state.matieres.matieres);
  const { loading, error } = useSelector((state: RootState) => state.notes);

  // État local du formulaire de configuration
  const [idMatiere, setIdMatiere] = useState<number | "">("");
  const [semestre, setSemestre] = useState<"1" | "2" | "3">("1");
  const [coeffN, setCoeffN] = useState<number>(1);
  const [dateCompo, setDateCompo] = useState(new Date().toISOString().split("T")[0]);
  
  // État local pour les notes des étudiants { id_etudiant: valeur_note }
  const [notesValues, setNotesValues] = useState<{ [key: number]: string }>({});
  const [successMsg, setSuccessMsg] = useState(false);

  useEffect(() => {
    if (id) dispatch(fetchClasseById(Number(id)));
    dispatch(fetchMatieres());
    return () => { dispatch(clearNotesState()); };
  }, [id, dispatch]);

  const handleNoteChange = (etudiantId: number, value: string) => {
    setNotesValues((prev) => ({ ...prev, [etudiantId]: value }));
  };

  const handleSave = async () => {
    if (!idMatiere || !currentClasse?.etudiants) {
      alert("Veuillez sélectionner une matière");
      return;
    }

    // Préparation du tableau de notes pour le mode "Bulk"
    const notesToSave: INote[] = currentClasse.etudiants
      .filter(etudiant => notesValues[etudiant.id_etudiant!] !== undefined && notesValues[etudiant.id_etudiant!] !== "")
      .map((etudiant) => ({
        note: parseFloat(notesValues[etudiant.id_etudiant!]),
        date_compo: dateCompo,
        coefficientN: coeffN,
        semestre: semestre,
        id_etudiant: etudiant.id_etudiant!,
        id_matiere: Number(idMatiere),
      }));

    if (notesToSave.length === 0) return alert("Aucune note saisie");

    const result = await dispatch(addNotes(notesToSave));
    if (addNotes.fulfilled.match(result)) {
      setSuccessMsg(true);
      setTimeout(() => setSuccessMsg(false), 3000);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
          <ChevronLeft size={20} /> Retour
        </button>
        {successMsg && (
          <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 px-4 py-2 rounded-xl border border-emerald-500/20">
            <CheckCircle2 size={18} /> Notes enregistrées avec succès !
          </div>
        )}
      </div>

      <div className="bg-slate-800 border border-slate-700 rounded-3xl p-8 shadow-2xl">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-white flex items-center gap-3">
            <ClipboardList className="text-red-400" size={32} />
            Carnet de Notes : {currentClasse?.libelle}
          </h1>
          <p className="text-slate-400 mt-1">Saisie groupée des résultats par matière</p>
        </div>

        {/* Configuration de l'évaluation */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10 p-6 bg-slate-900/50 rounded-2xl border border-slate-700">
          <div>
            <label className="block text-slate-400 text-xs font-bold uppercase mb-2">Matière</label>
            <select 
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:border-red-400 outline-none"
              value={idMatiere}
              onChange={(e) => setIdMatiere(Number(e.target.value))}
            >
              <option value="">Sélectionner...</option>
              {matieres.map(m => <option key={m.id_matiere} value={m.id_matiere}>{m.nomM}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-slate-400 text-xs font-bold uppercase mb-2">Semestre</label>
            <select 
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:border-red-400 outline-none"
              value={semestre}
              onChange={(e) => setSemestre(e.target.value as any)}
            >
              <option value="1">Semestre 1</option>
              <option value="2">Semestre 2</option>
              <option value="3">Semestre 3</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-400 text-xs font-bold uppercase mb-2">Coeff. Note</label>
            <input 
              type="number" min="1"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:border-red-400 outline-none"
              value={coeffN}
              onChange={(e) => setCoeffN(Number(e.target.value))}
            />
          </div>

          <div>
            <label className="block text-slate-400 text-xs font-bold uppercase mb-2">Date d'examen</label>
            <input 
              type="date"
              className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white focus:border-red-400 outline-none"
              value={dateCompo}
              onChange={(e) => setDateCompo(e.target.value)}
            />
          </div>
        </div>

        {/* Liste des étudiants */}
        <div className="overflow-hidden border border-slate-700 rounded-2xl bg-slate-900/30">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/50 text-slate-400 text-[11px] uppercase tracking-tighter font-bold">
                <th className="px-6 py-4">Étudiant</th>
                <th className="px-6 py-4 w-48 text-center">Note sur 20</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {currentClasse?.etudiants?.map((etudiant) => (
                <tr key={etudiant.id_etudiant} className="hover:bg-slate-700/20 transition-colors">
                  <td className="px-6 py-4 text-white font-medium">
                    {etudiant.nomE} {etudiant.prenomE}
                  </td>
                  <td className="px-6 py-4">
                    <input 
                      type="number" step="0.25" min="0" max="20"
                      placeholder="0.00"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-center text-white focus:ring-2 focus:ring-red-400 outline-none transition-all font-bold"
                      onChange={(e) => handleNoteChange(etudiant.id_etudiant!, e.target.value)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {error && (
          <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 flex items-center gap-3 text-sm">
            <AlertCircle size={18} /> {error}
          </div>
        )}

        <button 
          onClick={handleSave}
          disabled={loading}
          className={`mt-8 w-full py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all ${
            loading ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-green-500/10 border border-green-500/20 text-green-400 hover:bg-green-500/20'
          }`}
        >
          {loading ? <span className="loading loading-spinner"></span> : <Save size={24} />}
          ENREGISTRER LES NOTES
        </button>
      </div>
    </div>
  );
};

export default GestionNotes;