import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { IMatiere } from "../../zod";
import type { RootState } from "..";

//Interface du state Redux
interface MatiereState {
  matieres: IMatiere[];
  loading: boolean;
  error: string | null;
}

//State initial
const initialState: MatiereState = {
  matieres: [],
  loading: false,
  error: null,
};

/*PARTIE APPEL API
 * Get : fetchMatieres  Charger toutes les matières
 */

export const fetchMatieres = createAsyncThunk(
  "matieres/fetchMatieres",
  async (_, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3000/api/matieres");

      if (!response.ok) {
        throw new Error("Erreur lors du chargement des matières");
      }

      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

//addMatiere (POST) : Ajouter une nouvelle matière
export const addMatiere = createAsyncThunk(
  "matieres/addMatiere",
  async (newMatiere: Omit<IMatiere, "id_matiere">, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3000/api/matieres", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMatiere),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la création de la matière");
      }

      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

//updateMatiere (PUT) : Modifier une matière
export const updateMatiere = createAsyncThunk(
  "matieres/updateMatiere",
  async (updatedMatiere: IMatiere, thunkAPI) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/matieres/${updatedMatiere.id_matiere}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(updatedMatiere),
        },
      );

      if (!response.ok) {
        throw new Error("Erreur lors de la modification de la matière");
      }

      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// deleteMatiere (DELETE) : Supprimer une matière
export const deleteMatiere = createAsyncThunk(
  "matieres/deleteMatiere",
  async (id: number, thunkAPI) => {
    try {
      const response = await fetch(`http://localhost:3000/api/matieres/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression de la matière");
      }

      return id;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

/*PARTIE REDUX
 * Création du slice
 */
const matieresSlice = createSlice({
  name: "matieres",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      //FETCH Matieres(Pour Charger toutes les matieres)
      .addCase(fetchMatieres.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchMatieres.fulfilled,
        (state, action: PayloadAction<IMatiere[]>) => {
          state.loading = false;
          state.matieres = action.payload;
        },
      )
      .addCase(fetchMatieres.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // ADD CLASSE(Pour Ajouter une classe)
      .addCase(addMatiere.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        addMatiere.fulfilled,
        (state, action: PayloadAction<IMatiere>) => {
          state.loading = false;
          state.matieres.push(action.payload);
        },
      )
      .addCase(addMatiere.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // UPDATE CLASSE(Pour Modifier une classe)
      .addCase(updateMatiere.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        updateMatiere.fulfilled,
        (state, action: PayloadAction<IMatiere>) => {
          state.loading = false;
          const index = state.matieres.findIndex(
            (m) => m.id_matiere === action.payload.id_matiere,
          );
          if (index !== -1) {
            state.matieres[index] = action.payload;
          }
        },
      )
      .addCase(updateMatiere.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // DELETE CLASSE(Pour Supprimer une classe)
      .addCase(deleteMatiere.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        deleteMatiere.fulfilled,
        (state, action: PayloadAction<number>) => {
          state.loading = false;
          state.matieres = state.matieres.filter(
            (m) => m.id_matiere !== action.payload,
          );
        },
      )
      .addCase(deleteMatiere.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

//  Selectors pour faciliter l'accès aux données dans tes composants
export const selectMatieres = (state: RootState) => state.matieres.matieres;
export const selectMatieresLoading = (state: RootState) =>
  state.matieres.loading;
export const selectMatieresError = (state: RootState) => state.matieres.error;

export default matieresSlice.reducer;
