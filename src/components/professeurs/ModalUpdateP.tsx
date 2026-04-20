import { useRef, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../Redux";
import { updateProfesseur } from "../../Redux/slices/professeurSlice";
import type { IProfesseur } from "../../zod";

interface ModalUpdatePProps {
  professeur: IProfesseur;
}

const ModalUpdateP = ({ professeur }: ModalUpdatePProps) => {
  const modalRef = useRef<HTMLDialogElement>(null);
  const dispatch = useDispatch<AppDispatch>();

  // Récupération des matières et de l'état global
  const { matieres } = useSelector((state: RootState) => state.matieres);
  const { loading, error } = useSelector((state: RootState) => state.professeurs);

  // États du formulaire initialisés avec les données du prof
  const [nomP, setNomP] = useState(professeur.nomP);
  const [prenomP, setPrenomP] = useState(professeur.prenomP);
  const [selectedMatieres, setSelectedMatieres] = useState<number[]>([]);
  const [success, setSuccess] = useState("");

  // Synchronisation des données quand le modal s'ouvre
  useEffect(() => {
    setNomP(professeur.nomP);
    setPrenomP(professeur.prenomP);
    if (professeur.matieres) {
      setSelectedMatieres(professeur.matieres.map((m) => m.id_matiere!));
    }
  }, [professeur]);

  const handleMatiereChange = (id: number) => {
    setSelectedMatieres((prev) =>
      prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess("");

    if (!nomP.trim() || !prenomP.trim()) return;

    try {
      await dispatch(
        updateProfesseur({
          ...professeur,
          nomP,
          prenomP,
          id_matieres: selectedMatieres, // On passe les nouveaux IDs au backend
        } as any)
      ).unwrap();

      setSuccess("Professeur mis à jour !");

      setTimeout(() => {
        modalRef.current?.close();
        setSuccess("");
      }, 1000);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      {/* Bouton d'ouverture (Icon Edit) */}
       <button
        onClick={() => modalRef.current?.showModal()}
        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 transition-all"
      >
        Modifier
      </button>

      <dialog ref={modalRef} className="modal">
        <div className="modal-box bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-0 text-left">
          
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white">Modifier le professeur</h2>
            <button
              type="button"
              onClick={() => modalRef.current?.close()}
              className="text-gray-400 hover:text-white text-xl"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="px-6 py-5 space-y-4">
              {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-500/10 border border-green-500 text-green-400 px-4 py-3 rounded-xl text-sm">
                  {success}
                </div>
              )}

              {/* Nom */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                  Nom <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={nomP}
                  onChange={(e) => setNomP(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  required
                />
              </div>

              {/* Prénom */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                  Prénom <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={prenomP}
                  onChange={(e) => setPrenomP(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  required
                />
              </div>

              {/* Matières */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                  Matières enseignées
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto p-2 bg-slate-800/50 rounded-xl border border-slate-700">
                  {matieres.map((m) => (
                    <label key={m.id_matiere} className="flex items-center space-x-3 cursor-pointer p-2 hover:bg-slate-700 rounded-lg transition-colors">
                      <input
                        type="checkbox"
                        className="checkbox checkbox-primary checkbox-sm"
                        checked={selectedMatieres.includes(m.id_matiere!)}
                        onChange={() => handleMatiereChange(m.id_matiere!)}
                      />
                      <span className="text-sm text-gray-300">{m.nomM}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => modalRef.current?.close()}
                className="px-4 py-2 rounded-xl border border-slate-700 text-gray-300 hover:bg-slate-800"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-2 rounded-xl bg-amber-600 text-white font-semibold hover:bg-amber-700 disabled:opacity-50 transition-all"
              >
                {loading ? "Mise à jour..." : "Enregistrer"}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default ModalUpdateP;