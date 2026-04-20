import { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../Redux";
import { assignClasses, fetchProfesseurs } from "../../Redux/slices/professeurSlice";
import { LayoutGrid, Check } from "lucide-react";
import type { IProfesseur } from "../../zod";
import { fetchClasses } from "../../Redux/slices/classesSlice";

interface Props {
  professeur: IProfesseur;
}

const ModalAssignC = ({ professeur }: Props) => {
  const modalRef = useRef<HTMLDialogElement>(null);
  const dispatch = useDispatch<AppDispatch>();
  
  const { classes } = useSelector((state: RootState) => state.classes);
  const { loading } = useSelector((state: RootState) => state.professeurs);
  
  const [selectedClasses, setSelectedClasses] = useState<number[]>([]);
  const [success, setSuccess] = useState("");

  // Au clic sur le bouton, on charge les classes et on pré-coche celles du prof
  const handleOpen = () => {
    dispatch(fetchClasses());
    // Si ton IProfesseur contient déjà ses classes (via un futur getProfesseur mis à jour)
    if (professeur.classes) {
      setSelectedClasses(professeur.classes.map(c => c.id_classe!));
    }
    modalRef.current?.showModal();
  };

  const toggleClasse = (id: number) => {
    setSelectedClasses(prev => 
      prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await dispatch(assignClasses({ 
        id_professeur: professeur.id_professeur!, 
        id_classes: selectedClasses 
      })).unwrap();
      
      setSuccess("Affectation réussie !");
      dispatch(fetchProfesseurs()); // Pour rafraîchir la liste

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
        onClick={handleOpen}
        className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 transition-all group"
        title="Assigner des classes"
      >
        <LayoutGrid size={18} />
      </button>

      <dialog ref={modalRef} className="modal">
        <div className="modal-box bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-0">
          <div className="px-6 py-4 border-b border-slate-800 flex justify-between items-center">
            <h3 className="font-bold text-white">Classes de {professeur.nomP}</h3>
            <button onClick={() => modalRef.current?.close()} className="text-slate-500 hover:text-white">✕</button>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            {success && <div className="mb-4 p-3 bg-emerald-500/10 border border-emerald-500 text-emerald-400 rounded-xl text-sm">{success}</div>}
            
            <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto mb-6">
              {classes.map((classe) => (
                <div 
                  key={classe.id_classe}
                  onClick={() => toggleClasse(classe.id_classe!)}
                  className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                    selectedClasses.includes(classe.id_classe!)
                    ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400"
                    : "bg-slate-800/50 border-slate-700 text-slate-400 hover:border-slate-600"
                  }`}
                >
                  <span className="text-sm font-medium">{classe.libelle}</span>
                  {selectedClasses.includes(classe.id_classe!) && <Check size={16} />}
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button type="button" onClick={() => modalRef.current?.close()} className="flex-1 px-4 py-2 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-all">Annuler</button>
              <button type="submit" disabled={loading} className="flex-1 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 transition-all disabled:opacity-50">
                {loading ? "Enregistrement..." : "Confirmer"}
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
};

export default ModalAssignC;