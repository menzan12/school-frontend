import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { IEtudiant } from "../../zod";
import type { RootState } from "..";

//Interface du state Redux
interface EtudiantsState {
  etudiants: IEtudiant[];
  loading: boolean;
  error: string | null;
}

//State initial
const initialState: EtudiantsState = {
  etudiants: [],
  loading: false,
  error: null,
};

/*PARTIE APPEL API
 * Get : Pour Charger toutes les etudiants
 */

export const fetchEtudiants = createAsyncThunk(
  "etudiants/fetchEtudiants",
  async (_, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3000/api/etudiants");

      if (!response.ok) {
        throw new Error("Erreur lors du chargement des etudiants");
      }

      const resJson = await response.json();

      
      console.log(
        "Type de donnée :",
        Array.isArray(resJson) ? "Tableau" : "Objet",
      );
      console.log("Contenu :", resJson);

      return resJson;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

//addEtudiant(POST) : Pour  Ajouter un etudiant
export const addEtudiant = createAsyncThunk(
  "etudiants/addEtudiant",
  async (newEtudiant: Omit<IEtudiant, "id_etudiant">, thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3000/api/etudiants", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(newEtudiant),
      });
      if (!response.ok) {
        throw new Error("Erreur lors de la création de la etudiants");
      }
      const data: IEtudiant = await response.json();
      return data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

//updateEtudiant(PUT) : Pour Modifier un etudiant
export const updateEtudiant = createAsyncThunk(
  "etudiants/updateEtudiant",
  async (updateEtudiant: IEtudiant, thunkAPI) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/etudiants/${updateEtudiant.id_etudiant}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updateEtudiant),
        },
      );

      if (!response.ok) {
        throw new Error("Erreur lors de la modification de de l'etudiant");
      }
      const data: IEtudiant = await response.json();
      return data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

//deleteEtudiant(DELETE) : Pour Supprimer un etudiant
export const deleteEtudiant = createAsyncThunk(
  "etudiants/deleteEtudiant",
  async (id: number, thunkAPI) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/etudiants/${id}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(" Erreur lors de la suppression de l'etudiant");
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
const etudiantsSlice = createSlice({
  name: "etudiants",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      //FETCH etudiants(Pour Charger toutes les etudiants)
      .addCase(fetchEtudiants.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchEtudiants.fulfilled,
        (state, action: PayloadAction<IEtudiant[]>) => {
          state.loading = false;
          state.etudiants = action.payload;
        },
      )
      .addCase(fetchEtudiants.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

    // ADD etudiants(Pour Ajouter un etudiant)
  .addCase(addEtudiant.pending,(state) => {
      state.loading = true 
      state.error = null 
    })
    .addCase(addEtudiant.fulfilled, (state, action: PayloadAction<IEtudiant>) => {
      state.loading = false
      state.etudiants.push(action.payload)
    })
    .addCase(addEtudiant.rejected, (state, action) => {
      state.loading = false
      state.error = action.payload as string
    })

          // UPDATE etudiants(Pour Modifier un etudiant)
.addCase(updateEtudiant.pending, (state) => {
  state.loading = true
  state.error = null
})
.addCase(updateEtudiant.fulfilled, (state, action: PayloadAction<IEtudiant>) => {
  state.loading= false
  
  const index = state.etudiants.findIndex((etudiant) => etudiant.id_etudiant === action.payload.id_etudiant) 

  if (index !== -1) {
    state.etudiants[index] = action.payload
  }
}) 
.addCase(updateEtudiant.rejected, (state, action) => {
  state.loading = false
  state.error = action.payload as string
})

      // DELETE etudiant(Pour Supprimer un etudiant)
.addCase(deleteEtudiant.pending, (state) => {
  state.loading = true
  state .error = null
})
.addCase(deleteEtudiant.fulfilled,(state, action: PayloadAction<number>) => {
  state.loading = false
  state.etudiants = state.etudiants.filter((etudiant) => etudiant.id_etudiant !== action.payload)
})
.addCase(deleteEtudiant.rejected, (state, action) => {
  state.loading = false
  state.error = action.payload as string
})
  },
});

// Selectors pour faciliter l'accès aux données dans tes composants
export const selectEtudiants = (state: RootState) => state.etudiants.etudiants
export const selectLoading = (state : RootState) => state.etudiants.loading
export const selectError = (state : RootState) => state.etudiants.error

export default etudiantsSlice.reducer
