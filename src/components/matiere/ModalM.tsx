import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../Redux";
import { addMatiere } from "../../Redux/slices/matiereSlice";

const ModalM = () => {

  const modalRef = useRef<HTMLDialogElement>(null);
  const dispatch = useDispatch<AppDispatch>();

  const {loading, error} = useSelector((state: RootState) => state.matieres)
   const [nomM, setNomM] = useState("");
  const [coefficientM, setCoefficientM] = useState<number>(1);
  const [success, setSuccess] = useState("")

   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess("");

    // Petite validation simple avant envoi
    if (!nomM.trim() || coefficientM < 1) {
      return;
    }

    try {
      await dispatch(
        addMatiere({
          nomM,
          coefficientM,
        })
      ).unwrap();

      setSuccess("Matière créée avec succès");

      // Reset du formulaire
      setNomM("");
      setCoefficientM(1);

      // Fermeture du modal après 1 seconde
      setTimeout(() => {
        modalRef.current?.close();
        setSuccess("");
      }, 1000);
    } catch (err) {
      console.error("Erreur lors de l'ajout de la matière:", err);
    }
  }

  return (
        <div>
      <button
        className="btn btn_modal"
        onClick={() => modalRef.current?.showModal()}
      >
        + Nouvelle matière
      </button>

      <dialog ref={modalRef} className="modal">
        <div className="modal-box bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-0 text-left">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white">Nouvelle matière</h2>
            <button
              type="button"
              onClick={() => modalRef.current?.close()}
              className="text-gray-400 hover:text-white text-xl"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="px-6 py-5 space-y-5">
              {/* Messages d'état */}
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

              {/* Champ Nom de la matière */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  NOM DE LA MATIÈRE <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  placeholder="ex: Mathématiques"
                  value={nomM}
                  onChange={(e) => setNomM(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-400"
                  required
                />
              </div>

              {/* Champ Coefficient */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  COEFFICIENT <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  value={coefficientM}
                  onChange={(e) => setCoefficientM(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
                  required
                />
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
                className="px-4 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 disabled:opacity-50 font-semibold transition-all"
              >
                {loading ? "Création..." : "Créer la matière"}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  )
};

export default ModalM;
