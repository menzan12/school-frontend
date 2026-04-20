import { useDispatch, useSelector } from "react-redux";
import type { IClasse } from "../../zod";
import type { AppDispatch, RootState } from "../../Redux";
import { useEffect, useRef, useState } from "react";
import { updateClasse } from "../../Redux/slices/classesSlice";

interface ClasseModalProps {
  classe: IClasse;
}

const ModalUpdateC = ({ classe }: ClasseModalProps) => {
  const modalRef = useRef<HTMLDialogElement>(null);
  const dispatch = useDispatch<AppDispatch>();

  const { loading, error } = useSelector((state: RootState) => state.classes);

  const [libelle, setLibelle] = useState(classe.libelle);
  const [capaciteMax, setCapaciteMax] = useState(classe.capacite_max);
  const [success, setSuccess] = useState("");

  // Mettre à jour les valeurs quand la classe change

  useEffect(() => {
    setLibelle(classe.libelle);
    setCapaciteMax(classe.capacite_max);
  }, [classe]);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setSuccess("");

    if (!libelle.trim()) {
      return;
    }

    if (capaciteMax < 1) {
      return;
    }

    try {
      await dispatch(
        updateClasse({
          id_classe: classe.id_classe,
          libelle,
          capacite_max: capaciteMax,
        }),
      ).unwrap();

      setSuccess("Classe modifiée avec succès");

      setTimeout(() => {
        modalRef.current?.close();
        setSuccess("");
      }, 1000);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <button
        onClick={() => modalRef.current?.showModal()}
        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 hover:bg-amber-500/20 transition-all"
      >
        Modifier
      </button>

      <dialog ref={modalRef} className="modal">
        <div className="modal-box bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-lg p-0">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white">Modifier la classe</h2>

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

              {/* Libellé */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  LIBELLÉ <span className="text-red-400">*</span>
                </label>

                <input
                  type="text"
                  value={libelle}
                  onChange={(e) => setLibelle(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              {/* Capacité max */}
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  CAPACITÉ MAXIMALE <span className="text-red-400">*</span>
                </label>

                <input
                  type="number"
                  min={1}
                  value={capaciteMax}
                  onChange={(e) => setCapaciteMax(Number(e.target.value))}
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
                className="px-4 py-2 rounded-xl bg-amber-500 text-white hover:bg-amber-600 disabled:opacity-50"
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

export default ModalUpdateC;
