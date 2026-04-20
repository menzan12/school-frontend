import { useDispatch, useSelector } from "react-redux";
import type { IMatiere } from "../../zod";
import type { AppDispatch, RootState } from "../../Redux";
import { useEffect, useRef, useState } from "react";
import { updateMatiere } from "../../Redux/slices/matiereSlice";

interface MatiereModalProps {
  matiere: IMatiere;
}

const ModalUpdateM = ({ matiere }: MatiereModalProps) => {
  const modalRef = useRef<HTMLDialogElement>(null);
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error } = useSelector((state: RootState) => state.matieres);

  const [nomM, setNomM] = useState(matiere.nomM);
  const [coefficientM, setCoefficientM] = useState(matiere.coefficientM);
  const [success, setSuccess] = useState("");

  // Mettre à jour les champs si la prop matiere change
  useEffect(() => {
    setNomM(matiere.nomM);
    setCoefficientM(matiere.coefficientM);
  }, [matiere]);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess("");

    if (!nomM.trim()) return;
    if (coefficientM < 1) return;

    try {
      await dispatch(
        updateMatiere({
          id_matiere: matiere.id_matiere,
          nomM,
          coefficientM,
        }),
      ).unwrap();

      setSuccess("Matière modifiée avec succès");

      setTimeout(() => {
        modalRef.current?.close();
        setSuccess("");
      }, 1000);
    } catch (error) {
      console.error("Erreur lors de la mise à jour:", error);
    }
  };

  return (
    <>
      <button
        onClick={() => modalRef.current?.showModal()}
        className=" flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 transition-all"
      >
        Modifier
      </button>

      <dialog ref={modalRef} className="modal">
        <div className="modal-box bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-0 ">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white">Modifier la matière</h2>
            <button
              type="button"
              onClick={() => modalRef.current?.close()}
              className="text-gray-400 hover:text-white text-xl"
            >
              ×
            </button>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleUpdate}>
            <div className="px-6 py-5 space-y-5">
              {/* Message erreur */}
              {error && (
                <div className="bg-red-500/10 border border-red-500 text-red-400 px-4 py-3 rounded-xl text-sm">
                  {error}
                </div>
              )}

              {/* Message succès */}
              {success && (
                <div className="bg-green-500/10 border border-green-500 text-green-400 px-4 py-3 rounded-xl text-sm">
                  {success}
                </div>
              )}

              {/* Nom de la matière */}
              <div>
                <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">
                  Nom de la matière <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={nomM}
                  onChange={(e) => setNomM(e.target.value)}
                  placeholder="ex: Mathématiques"
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              {/* Coefficient */}
              <div>
                <label className="block text-sm text-gray-400 mb-2 uppercase tracking-wider">
                  Coefficient <span className="text-red-400">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  value={coefficientM}
                  onChange={(e) => setCoefficientM(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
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
                className="px-4 py-2 rounded-xl bg-yellow-600 text-white hover:bg-yellow-700 disabled:opacity-50 transition-all font-semibold"
              >
                {loading ? "Modification..." : "Enregistrer"}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
};

export default ModalUpdateM;