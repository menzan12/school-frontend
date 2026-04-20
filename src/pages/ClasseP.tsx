import {  School } from "lucide-react";
import { useSelector } from "react-redux";
import ModalC from "../components/classes/ModalC";
import type { RootState } from "../Redux";
import ListClasse from "../components/classes/ListClasse";


const ClasseP = () => {
  const classes = useSelector(
    (state: RootState) => state.classes.classes
  );

  return (
    <div>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-200 border border-blue-500">
            <School size={20} className="text-blue-400" />
          </div>

           <div>
            <h1 className="text-3xl font-bold">Classes</h1>
            <p className="font-semibold text-gray-600">
              {classes.length} classe(s) enregistrée(s)
            </p>
          </div>
        </div>

        <ModalC />
      </div>
      <ListClasse/>
 </div>
  );
};
export default ClasseP;