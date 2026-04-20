import type { RootState } from "..";
import type { IClasse, IEtudiant, IProfesseur } from "../../zod";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

// Interface spécifique pour les détails complets d'une classe
interface IClasseDetails extends IClasse {
  etudiants: IEtudiant[];
  professeurs: IProfesseur[];
}

// Interface du state Redux
interface ClassesState {
  classes: IClasse[];
  currentClasse: IClasseDetails | null; // Stocke la classe consultée (avec ses listes)
  loading: boolean;
  error: string | null;
}

// State initial
const initialState: ClassesState = {
  classes: [],
  currentClasse: null,
  loading: false,
  error: null,
};

/*PARTIE APPEL API
 * Get : Pour Charger toutes les classes
 */

// 1. Charger toutes les classes (Liste simple)
export const fetchClasses = createAsyncThunk(
  "classes/fetchClasses",
  async (_, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3000/api/classes");
      if (!response.ok) throw new Error("Erreur lors du chargement des classes");
      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 2. Charger une classe par son ID (Détails : étudiants + professeurs)
export const fetchClasseById = createAsyncThunk(
  "classes/fetchClasseById",
  async (id: number, thunkAPI) => {
    try {
      const response = await fetch(`http://localhost:3000/api/classes/${id}`);
      if (!response.ok) throw new Error("Erreur lors de la récupération des détails de la classe");
      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 3. Ajouter une classe
export const addClasse = createAsyncThunk(
  "classes/addClasse",
  async (newClasse: Omit<IClasse, "id_classe">, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3000/api/classes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(newClasse),
      });
      if (!response.ok) throw new Error("Erreur lors de la création de la classe");
      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 4. Modifier une classe
export const updateClasse = createAsyncThunk(
  "classes/updateClasse",
  async (updatedClasse: IClasse, thunkAPI) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/classes/${updatedClasse.id_classe}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedClasse),
        }
      );
      if (!response.ok) throw new Error("Erreur lors de la modification de la classe");
      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 5. Supprimer une classe
export const deleteClasse = createAsyncThunk(
  "classes/deleteClasse",
  async (id: number, thunkAPI) => {
    try {
      const response = await fetch(`http://localhost:3000/api/classes/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Erreur lors de la suppression de la classe");
      return id;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

/*PARTIE REDUX
 * Création du slice
 */
const classesSlice = createSlice({
  name: "classes",
  initialState,
  reducers: {
    // Action pour nettoyer la classe actuelle quand on quitte la page détail
    clearCurrentClasse: (state) => {
      state.currentClasse = null;
    },
  },
  extraReducers: (builder) => {
    builder
      //FETCH CLASSES(Pour Charger toutes les classes)
      .addCase(fetchClasses.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClasses.fulfilled, (state, action: PayloadAction<IClasse[]>) => {
        state.loading = false;
        state.classes = action.payload;
      })
      .addCase(fetchClasses.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // FETCH BY ID (Détails)
      .addCase(fetchClasseById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchClasseById.fulfilled, (state, action: PayloadAction<IClasseDetails>) => {
        state.loading = false;
        state.currentClasse = action.payload;
      })
      .addCase(fetchClasseById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

     // ADD CLASSE(Pour Ajouter une classe)
      .addCase(addClasse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addClasse.fulfilled, (state, action: PayloadAction<IClasse>) => {
        state.classes.push(action.payload);
      })
        .addCase(addClasse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })


      // UPDATE CLASSE(Pour Modifier une classe)
        .addCase(updateClasse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateClasse.fulfilled, (state, action: PayloadAction<IClasse>) => {
        const index = state.classes.findIndex(
          (c) => c.id_classe === action.payload.id_classe
        );
        if (index !== -1) {
          state.classes[index] = action.payload;
        }
      })
       .addCase(updateClasse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // DELETE CLASSE(Pour Supprimer une classe)
      .addCase(deleteClasse.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteClasse.fulfilled, (state, action: PayloadAction<number>) => {
        state.classes = state.classes.filter((c) => c.id_classe !== action.payload);
      })
       .addCase(deleteClasse.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentClasse } = classesSlice.actions;

// Selectors
export const selectClasses = (state: RootState) => state.classes.classes;
export const selectCurrentClasse = (state: RootState) => state.classes.currentClasse;
export const selectClassesLoading = (state: RootState) => state.classes.loading;
export const selectClassesError = (state: RootState) => state.classes.error;

export default classesSlice.reducer;