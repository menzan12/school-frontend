import { useDispatch, useSelector } from "react-redux";
import type { IEtudiant } from "../../zod"; // Vérifie ton chemin vers zod
import type { AppDispatch, RootState } from "../../Redux";
import { useEffect, useRef, useState } from "react";
import { updateEtudiant } from "../../Redux/slices/etudiantsSlice"; // Assure-toi que l'action existe

interface EtudiantModalProps {
  etudiant: IEtudiant;
}

const ModalUpdateE = ({ etudiant }: EtudiantModalProps) => {
  const modalRef = useRef<HTMLDialogElement>(null);
  const dispatch = useDispatch<AppDispatch>();

  // On récupère les classes pour le menu déroulant
  const { classes } = useSelector((state: RootState) => state.classes);
  const { loading, error } = useSelector((state: RootState) => state.etudiants);

  // État local calqué sur la structure d'un étudiant
  const [formData, setFormData] = useState({
    nomE: etudiant.nomE,
    prenomE: etudiant.prenomE,
    genreE: etudiant.genreE,
    date_naissance: etudiant.date_naissance,
    id_classe: etudiant.id_classe,
  });

  const [success, setSuccess] = useState("");

  // Synchronisation si l'étudiant change (utile si la liste est rafraîchie)
  useEffect(() => {
    setFormData({
      nomE: etudiant.nomE,
      prenomE: etudiant.prenomE,
      genreE: etudiant.genreE,
      date_naissance: etudiant.date_naissance,
      id_classe: etudiant.id_classe,
    });
  }, [etudiant]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  const { name, value } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: name === "id_classe" ? Number(value) : value,
  }));
};

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSuccess("");

    try {
      await dispatch(
        updateEtudiant({
          id_etudiant: etudiant.id_etudiant,
          ...formData,
        }),
      ).unwrap();

      setSuccess("Étudiant modifié avec succès");

      setTimeout(() => {
        modalRef.current?.close();
        setSuccess("");
      }, 1000);
    } catch (err) {
      console.error(err);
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
            <h2 className="text-lg font-bold text-white">
              Modifier l'étudiant
            </h2>
            <button
              type="button"
              onClick={() => modalRef.current?.close()}
              className="text-gray-400 hover:text-white text-xl"
            >
              ×
            </button>
          </div>

          <form onSubmit={handleUpdate}>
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    NOM
                  </label>
                  <input
                    type="text"
                    name="nomE"
                    value={formData.nomE}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">
                    PRÉNOM
                  </label>
                  <input
                    type="text"
                    name="prenomE"
                    value={formData.prenomE}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  GENRE
                </label>
                <select
                  name="genreE"
                  value={formData.genreE}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  <option value="M">Masculin</option>
                  <option value="F">Féminin</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  DATE DE NAISSANCE
                </label>
                <input
                  type="date"
                  name="date_naissance"
                  value={formData.date_naissance}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  CLASSE
                </label>
                <select
                  name="id_classe"
                  value={formData.id_classe}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                >
                  {classes.map((c) => (
                    <option key={c.id_classe} value={c.id_classe}>
                      {c.libelle}
                    </option>
                  ))}
                </select>
              </div>
            </div>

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

export default ModalUpdateE;
