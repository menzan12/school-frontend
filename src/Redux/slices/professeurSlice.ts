import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { RootState } from "..";
import type { IProfesseur } from "../../zod";

// Interface du state
interface ProfesseurState {
  professeurs: IProfesseur[];
  loading: boolean;
  error: string | null;
}

const initialState: ProfesseurState = {
  professeurs: [],
  loading: false,
  error: null,
};

/*PARTIE APPEL API
 * Get : Pour Charger toutes les professeurs
 */

// 1. Charger tous les professeurs
export const fetchProfesseurs = createAsyncThunk(
  "professeurs/fetchProfesseurs",
  async (_, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3000/api/professeurs");
      if (!response.ok)
        throw new Error("Erreur lors du chargement des professeurs");
      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// 2. Ajouter un professeur (avec ses matières)
export const addProfesseur = createAsyncThunk(
  "professeurs/addProfesseur",
  async (
    newProf: { nomP: string; prenomP: string; id_matieres: number[] },
    thunkAPI,
  ) => {
    try {
      const response = await fetch("http://localhost:3000/api/professeurs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProf),
      });
      if (!response.ok)
        throw new Error("Erreur lors de la création du professeur");
      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// 3. Assigner des classes (Action spécifique)
export const assignClasses = createAsyncThunk(
  "professeurs/assignClasses",
  async (data: { id_professeur: number; id_classes: number[] }, thunkAPI) => {
    try {
      const response = await fetch(
        "http://localhost:3000/api/professeurs/assign-classe",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        },
      );
      if (!response.ok)
        throw new Error("Erreur lors de l'attribution des classes");
      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// 4.updateProfesseur (PUT) : Pour modifier l'identité d'un professeur
export const updateProfesseur = createAsyncThunk(
  "professeurs/updateProfesseur",
  async (updatedProf: IProfesseur, thunkAPI) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/professeurs/${updatedProf.id_professeur}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedProf),
        },
      );

      if (!response.ok) {
        throw new Error("Erreur lors de la modification du professeur");
      }

      const data = await response.json();
      // On s'attend à ce que le backend renvoie l'objet professeur mis à jour
      return data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// 5. Supprimer un professeur
export const deleteProfesseur = createAsyncThunk(
  "professeurs/deleteProfesseur",
  async (id: number, thunkAPI) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/professeurs/${id}`,
        {
          method: "DELETE",
        },
      );
      if (!response.ok) throw new Error("Erreur lors de la suppression");
      return id;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

/* --- CRÉATION DU SLICE --- */

const professeursSlice = createSlice({
  name: "professeurs",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // FETCH
      .addCase(fetchProfesseurs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchProfesseurs.fulfilled,
        (state, action: PayloadAction<IProfesseur[]>) => {
          state.loading = false;
          state.professeurs = action.payload;
        },
      )
      .addCase(fetchProfesseurs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ADD
      .addCase(addProfesseur.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        addProfesseur.fulfilled,
        (state, action: PayloadAction<IProfesseur>) => {
          state.loading = false;
          state.professeurs.push(action.payload);
        },
      )
      .addCase(addProfesseur.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // UPDATE CLASSE(Pour Modifier une classe)
      // UPDATE PROFESSEUR
      .addCase(updateProfesseur.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        updateProfesseur.fulfilled,
        (state, action: PayloadAction<IProfesseur>) => {
          state.loading = false;

          // On cherche l'index du prof dans le tableau local
          const index = state.professeurs.findIndex(
            (p) => p.id_professeur === action.payload.id_professeur,
          );

          // Si on le trouve, on remplace ses données par les nouvelles
          if (index !== -1) {
            state.professeurs[index] = action.payload;
          }
        },
      )
      .addCase(updateProfesseur.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // DELETE
      .addCase(deleteProfesseur.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        deleteProfesseur.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.professeurs = state.professeurs.filter(
            (p) => p.id_professeur !== action.payload,
          );
        },
      )
      .addCase(deleteProfesseur.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ASSIGN CLASSES (Optionnel : gérer le loading global)
      .addCase(assignClasses.pending, (state) => {
        state.loading = true;
      })
      .addCase(assignClasses.fulfilled, (state) => {
        state.loading = false;
      });
  },
});

// Sélecteurs
export const selectProfesseurs = (state: RootState) =>
  state.professeurs.professeurs;
export const selectProfLoading = (state: RootState) =>
  state.professeurs.loading;
export const selectError = (state: RootState) => state.professeurs.error;

export default professeursSlice.reducer;
