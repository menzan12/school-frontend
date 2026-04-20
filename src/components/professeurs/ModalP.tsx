import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../Redux";
import { addProfesseur } from "../../Redux/slices/professeurSlice";

const ModalProfesseur = () => {
  const modalRef = useRef<HTMLDialogElement>(null);
  const dispatch = useDispatch<AppDispatch>();

  // On récupère les matières pour le formulaire et l'état des profs pour les erreurs
  const { matieres } = useSelector((state: RootState) => state.matieres);
  const { loading, error } = useSelector((state: RootState) => state.professeurs);

  // États du formulaire
  const [nomP, setNomP] = useState("");
  const [prenomP, setPrenomP] = useState("");
  const [selectedMatieres, setSelectedMatieres] = useState<number[]>([]);
  const [success, setSuccess] = useState("");

  // Gestion du choix des matières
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
        addProfesseur({
          nomP,
          prenomP,
          id_matieres: selectedMatieres, // Le tableau d'IDs pour ton contrôleur
        })
      ).unwrap();

      setSuccess("Professeur ajouté avec succès");

      // Reset
      setNomP("");
      setPrenomP("");
      setSelectedMatieres([]);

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
      <button
        className="btn btn_modal"
        onClick={() => modalRef.current?.showModal()}
      >
        + Nouveau professeur
      </button>

      <dialog ref={modalRef} className="modal">
        <div className="modal-box bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-0 text-left">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white">Ajouter un professeur</h2>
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
                  placeholder="ex: KOFFI"
                  value={nomP}
                  onChange={(e) => setNomP(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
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
                  placeholder="ex: Jean-Marc"
                  value={prenomP}
                  onChange={(e) => setPrenomP(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
                  required
                />
              </div>

              {/* Sélection des Matières (Multi-select via checkboxes) */}
              <div>
                <label className="block text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">
                  Matières enseignées
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto p-2 bg-slate-800/50 rounded-xl border border-slate-700">
                  {matieres.length > 0 ? (
                    matieres.map((m) => (
                      <label key={m.id_matiere} className="flex items-center space-x-3 cursor-pointer p-2 hover:bg-slate-700 rounded-lg transition-colors">
                        <input
                          type="checkbox"
                          className="checkbox checkbox-primary checkbox-sm"
                          checked={selectedMatieres.includes(m.id_matiere!)}
                          onChange={() => handleMatiereChange(m.id_matiere!)}
                        />
                        <span className="text-sm text-gray-300">{m.nomM}</span>
                      </label>
                    ))
                  ) : (
                    <p className="text-xs text-gray-500 p-2 italic">Aucune matière disponible</p>
                  )}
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
                className="px-6 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 disabled:opacity-50 transition-all"
              >
                {loading ? "Enregistrement..." : "Enregistrer"}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default ModalProfesseur;