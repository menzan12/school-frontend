import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { INote } from "../../zod";
import type { RootState } from "..";

// Interface du state Redux
interface NotesState {
  notes: INote[];
  loading: boolean;
  error: string | null;
}

// State initial
const initialState: NotesState = {
  notes: [],
  loading: false,
  error: null,
};

/*PARTIE APPEL API
 * Get : Pour Charger toutes les etudiants
 */

// 1. Récupérer les notes d'un étudiant (pour le bulletin)
export const fetchNotesByEtudiant = createAsyncThunk(
  "notes/fetchNotesByEtudiant",
  async (idEtudiant: number, thunkAPI) => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/notes/etudiant/${idEtudiant}`,
      );
      if (!response.ok)
        throw new Error("Impossible de charger les notes de l'étudiant");
      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// 2. Ajouter une ou plusieurs notes (Bulk)
export const addNotes = createAsyncThunk(
  "notes/addNotes",
  async (newNotes: INote | INote[], thunkAPI) => {
    try {
      const response = await fetch("http://localhost:3000/api/notes", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(newNotes),
      });

      if (!response.ok) {
        throw new Error("Erreur lors de l'enregistrement des notes");
      }

      const data = await response.json();
      return data; // Le controller renvoie un message ou l'objet créé
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// 3. Rechercher des notes (Classe + Matière + Semestre)
export const searchNotes = createAsyncThunk(
  "notes/searchNotes",
  async (
    params: { id_classe: number; id_matiere: number; semestre: string },
    thunkAPI,
  ) => {
    try {
      const { id_classe, id_matiere, semestre } = params;
      const response = await fetch(
        `http://localhost:3000/api/notes/recherche?id_classe=${id_classe}&id_matiere=${id_matiere}&semestre=${semestre}`,
      );
      if (!response.ok)
        throw new Error("Erreur lors de la recherche des notes");
      return await response.json();
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

// 4. Supprimer une note
export const deleteNote = createAsyncThunk(
  "notes/deleteNote",
  async (id: number, thunkAPI) => {
    try {
      const response = await fetch(`http://localhost:3000/api/notes/${id}`, {
        method: "DELETE",
      });
      if (!response.ok)
        throw new Error("Erreur lors de la suppression de la note");
      return id;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(error.message);
    }
  },
);

/* --- PARTIE REDUX --- */
const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    clearNotesState: (state) => {
      state.notes = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // ADD NOTES (Bulk ou Unique)
      .addCase(addNotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addNotes.fulfilled, (state) => {
        state.loading = false;
        // On ne push pas forcément car en Bulk on reçoit souvent juste un message de succès
      })
      .addCase(addNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // FETCH BY ETUDIANT
      .addCase(fetchNotesByEtudiant.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        fetchNotesByEtudiant.fulfilled,
        (state, action: PayloadAction<INote[]>) => {
          state.loading = false;
          state.notes = action.payload;
        },
      )
      .addCase(fetchNotesByEtudiant.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // SEARCH NOTES
      .addCase(searchNotes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        searchNotes.fulfilled,
        (state, action: PayloadAction<INote[]>) => {
          state.loading = false;
          state.notes = action.payload;
        },
      )
      .addCase(searchNotes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      // DELETE NOTE
      .addCase(deleteNote.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteNote.fulfilled, (state, action: PayloadAction<number>) => {
        state.notes = state.notes.filter((n) => n.id_note !== action.payload);
      })
      .addCase(deleteNote.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearNotesState } = notesSlice.actions;

// Selectors
export const selectNotes = (state: RootState) => state.notes.notes;
export const selectNotesLoading = (state: RootState) => state.notes.loading;
export const selectNotesError = (state: RootState) => state.notes.error;

export default notesSlice.reducer;
