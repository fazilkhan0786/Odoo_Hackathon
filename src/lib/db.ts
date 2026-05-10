import { trips as initialTrips, stops as initialStops, Trip, Stop } from "./mock-data";
import { activities as initialActivities, packingList as initialPackingList, notes as initialNotes, expenses as initialExpenses, Activity, PackingItem, Note, Expense } from "./mock-data-extra";

const DB_KEY = "traveloop_db";

interface DBState {
  trips: Trip[];
  stops: Record<string, Stop[]>; // tripId -> stops
  activities: Activity[];
  packingList: Record<string, PackingItem[]>; // tripId -> packing list (or global if tripId is "global")
  notes: Note[];
  expenses: Expense[];
}

// Initial Seed
const getInitialState = (): DBState => {
  return {
    trips: [...initialTrips],
    stops: {
      "europe-summer-escape": [...initialStops], // mock stops belong to the first trip
    },
    activities: [...initialActivities],
    packingList: {
      "global": [...initialPackingList], // default global packing list
    },
    notes: [...initialNotes],
    expenses: [...initialExpenses],
  };
};

const readDB = (): DBState => {
  if (typeof window === "undefined") return getInitialState();
  const stored = localStorage.getItem(DB_KEY);
  if (!stored) {
    const state = getInitialState();
    localStorage.setItem(DB_KEY, JSON.stringify(state));
    return state;
  }
  return JSON.parse(stored) as DBState;
};

const writeDB = (state: DBState) => {
  if (typeof window === "undefined") return;
  localStorage.setItem(DB_KEY, JSON.stringify(state));
};

export const api = {
  // Trips
  getTrips: async (): Promise<Trip[]> => {
    return readDB().trips;
  },
  getTrip: async (id: string): Promise<Trip | undefined> => {
    return readDB().trips.find(t => t.id === id);
  },
  createTrip: async (trip: Omit<Trip, "id">): Promise<Trip> => {
    const db = readDB();
    const newTrip = { ...trip, id: Math.random().toString(36).substr(2, 9) };
    db.trips.push(newTrip);
    writeDB(db);
    return newTrip;
  },
  updateTrip: async (id: string, data: Partial<Trip>): Promise<Trip> => {
    const db = readDB();
    const idx = db.trips.findIndex(t => t.id === id);
    if (idx === -1) throw new Error("Trip not found");
    db.trips[idx] = { ...db.trips[idx], ...data };
    writeDB(db);
    return db.trips[idx];
  },
  deleteTrip: async (id: string): Promise<void> => {
    const db = readDB();
    db.trips = db.trips.filter(t => t.id !== id);
    writeDB(db);
  },

  // Stops
  getStops: async (tripId: string): Promise<Stop[]> => {
    const db = readDB();
    return db.stops[tripId] || [];
  },
  updateStops: async (tripId: string, stops: Stop[]): Promise<Stop[]> => {
    const db = readDB();
    db.stops[tripId] = stops;
    writeDB(db);
    return stops;
  },
  addStop: async (tripId: string, stop: Omit<Stop, "id" | "order">): Promise<Stop> => {
    const db = readDB();
    const tripStops = db.stops[tripId] || [];
    const newStop: Stop = {
      ...stop,
      id: Math.random().toString(36).substr(2, 9),
      order: tripStops.length + 1
    };
    db.stops[tripId] = [...tripStops, newStop];
    writeDB(db);
    return newStop;
  },

  // Expenses
  getExpenses: async (): Promise<Expense[]> => {
    return readDB().expenses;
  },
  addExpense: async (expense: Omit<Expense, "id">): Promise<Expense> => {
    const db = readDB();
    const newExpense = { ...expense, id: Math.random().toString(36).substr(2, 9) };
    db.expenses.push(newExpense);
    
    // Also update spent on trip
    const tripIdx = db.trips.findIndex(t => t.name === expense.trip || t.id === expense.trip);
    if (tripIdx !== -1) {
      db.trips[tripIdx].spent = (db.trips[tripIdx].spent || 0) + expense.amount;
    }

    writeDB(db);
    return newExpense;
  },

  // Packing
  getPackingList: async (tripId: string = "global"): Promise<PackingItem[]> => {
    return readDB().packingList[tripId] || [];
  },
  updatePackingItem: async (tripId: string = "global", itemId: string, done: boolean): Promise<void> => {
    const db = readDB();
    const list = db.packingList[tripId] || [];
    const idx = list.findIndex(i => i.id === itemId);
    if (idx !== -1) {
      list[idx].done = done;
      db.packingList[tripId] = list;
      writeDB(db);
    }
  },
  addPackingItem: async (tripId: string = "global", item: Omit<PackingItem, "id">): Promise<PackingItem> => {
    const db = readDB();
    const list = db.packingList[tripId] || [];
    const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) };
    db.packingList[tripId] = [...list, newItem];
    writeDB(db);
    return newItem;
  },

  // Notes
  getNotes: async (): Promise<Note[]> => {
    return readDB().notes || [];
  },
  addNote: async (note: Omit<Note, "id" | "when">): Promise<Note> => {
    const db = readDB();
    const newNote = { 
      ...note, 
      id: Math.random().toString(36).substr(2, 9),
      when: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })
    };
    db.notes = [newNote, ...(db.notes || [])];
    writeDB(db);
    return newNote;
  },
  updateNote: async (id: string, data: Partial<Note>): Promise<Note> => {
    const db = readDB();
    const idx = (db.notes || []).findIndex(n => n.id === id);
    if (idx === -1) throw new Error("Note not found");
    db.notes[idx] = { ...db.notes[idx], ...data };
    writeDB(db);
    return db.notes[idx];
  },
  deleteNote: async (id: string): Promise<void> => {
    const db = readDB();
    if (db.notes) {
      db.notes = db.notes.filter(n => n.id !== id);
      writeDB(db);
    }
  },
};
