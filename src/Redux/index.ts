import { configureStore } from "@reduxjs/toolkit";
import classesReducer from "./slices/classesSlice";
import etudiantsReducer from "./slices/etudiantsSlice"
import matiereReducer from "./slices/matiereSlice"
import professeursReducer from "./slices/professeurSlice"
import notesReducer from "./slices/notesSlice"

export const store = configureStore({
  reducer: {
    classes: classesReducer,
   etudiants: etudiantsReducer,
      matieres: matiereReducer,
   professeurs: professeursReducer,
   notes: notesReducer,

  }, 
});

// Types TypeScript
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;