import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../Redux";
import type { IEtudiant } from "../../zod";
import { addEtudiant } from "../../Redux/slices/etudiantsSlice";


const ModalE = () => {
  const modalRef = useRef<HTMLDialogElement>(null);
  const dispatch = useDispatch<AppDispatch>()

    const { classes } = useSelector((state: RootState) => state.classes);

  const {loading} = useSelector((state: RootState) => state.etudiants)

  const [formData, setFormData] = useState<Omit<IEtudiant, "id_etudiant">>({
    nomE:"",
    prenomE:"",
    genreE:"M",
    date_naissance:"",
    id_classe: 0,
  })
const [success, setSuccess] = useState("")

const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  const {name, value} = e.target
  setFormData((prev) => ({...prev, [name] : name === "id_classe" ? Number(value) : value}))
}

const handleSubmit = async(e:React.FormEvent) => {
  e.preventDefault()
      setSuccess("");

        // Validation simple
    if (formData.id_classe === 0) {
      alert("Veuillez sélectionner une classe");
      return;
    }
       try {
      await dispatch(addEtudiant(formData)).unwrap();

      setSuccess("Étudiant créé avec succès !");

      // Reset formulaire
      setFormData({
        nomE: "",
        prenomE: "",
        genreE: "M",
        date_naissance: "",
        id_classe: 0,
      });

      // Fermer le modal après 1 seconde
      setTimeout(() => {
        modalRef.current?.close();
        setSuccess("");
      }, 1000);
      
    } catch (error) {
      
      console.error("Erreur lors de la création:", error);
    }
}


  return (
    <div>
      <button
        className="btn btn_modal"
        onClick={() => modalRef.current?.showModal()}
      >
        + Nouvel Étudiant
      </button>

      <dialog ref={modalRef} className="modal">
        <div className="modal-box bg-slate-900 border border-slate-800">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white">Ajouter un étudiant</h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="px-6 py-5 space-y-5">
              {/* Nom */}
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Nom <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="nomE"
                  value={formData.nomE}
                  onChange={handleChange}
                  required
                  placeholder="Koffi"
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              {/* Prénom */}
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Prénom <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  name="prenomE"
                  value={formData.prenomE}
                  onChange={handleChange}
                  required
                  placeholder="Paul"
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              {/* Genre */}
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Genre <span className="text-red-400">*</span>
                </label>
                <select
                  name="genreE"
                  value={formData.genreE}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  <option value="M">Masculin</option>
                  <option value="F">Féminin</option>
                </select>
              </div>

              {/* Date de naissance */}
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Date de naissance <span className="text-red-400">*</span>
                </label>
                <input
                  type="date" // Utilisation du type date natif pour plus de sécurité
                  name="date_naissance"
                  value={formData.date_naissance}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              {/* Classe */}
              <div>
                <label className="block text-sm font-semibold text-gray-400 mb-2">
                  Classe <span className="text-red-400">*</span>
                </label>
                <select
                  name="id_classe"
                  value={formData.id_classe}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  <option value={0}>Sélectionner une classe</option>
                  {classes.map((classe) => (
                    <option key={classe.id_classe} value={classe.id_classe}>
                      {classe.libelle}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-800">
              <button
                type="button"
                onClick={() => modalRef.current?.close()}
                className="px-4 py-2 rounded-xl text-gray-300 hover:bg-slate-800 transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="btn_modal disabled:opacity-50"
              >
                {loading ? "Création..." : "Créer"}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default ModalE;
