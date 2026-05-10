import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/db";
import { Trip, Stop } from "@/lib/mock-data";
import { Expense, PackingItem } from "@/lib/mock-data-extra";

export function useTrips() {
  return useQuery({
    queryKey: ["trips"],
    queryFn: api.getTrips,
  });
}

export function useTrip(id: string) {
  return useQuery({
    queryKey: ["trips", id],
    queryFn: () => api.getTrip(id),
    enabled: !!id,
  });
}

export function useCreateTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.createTrip,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
    },
  });
}

export function useUpdateTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Trip> }) => api.updateTrip(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      queryClient.invalidateQueries({ queryKey: ["trips", id] });
    },
  });
}

export function useDeleteTrip() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.deleteTrip,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["trips"] });
    },
  });
}

export function useStops(tripId: string) {
  return useQuery({
    queryKey: ["stops", tripId],
    queryFn: () => api.getStops(tripId),
    enabled: !!tripId,
  });
}

export function useUpdateStops() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ tripId, stops }: { tripId: string; stops: Stop[] }) =>
      api.updateStops(tripId, stops),
    onSuccess: (_, { tripId }) => {
      queryClient.invalidateQueries({ queryKey: ["stops", tripId] });
    },
  });
}

export function useAddStop() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ tripId, stop }: { tripId: string; stop: Omit<Stop, "id" | "order"> }) =>
      api.addStop(tripId, stop),
    onSuccess: (_, { tripId }) => {
      queryClient.invalidateQueries({ queryKey: ["stops", tripId] });
    },
  });
}

export function useExpenses() {
  return useQuery({
    queryKey: ["expenses"],
    queryFn: api.getExpenses,
  });
}

export function useAddExpense() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.addExpense,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["trips"] });
    },
  });
}

export function usePackingList(tripId: string = "global") {
  return useQuery({
    queryKey: ["packing", tripId],
    queryFn: () => api.getPackingList(tripId),
  });
}

export function useUpdatePackingItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ tripId, itemId, done }: { tripId: string; itemId: string; done: boolean }) =>
      api.updatePackingItem(tripId, itemId, done),
    onSuccess: (_, { tripId }) => {
      queryClient.invalidateQueries({ queryKey: ["packing", tripId] });
    },
  });
}

export function useAddPackingItem() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ tripId, item }: { tripId: string; item: Omit<PackingItem, "id"> }) =>
      api.addPackingItem(tripId, item),
    onSuccess: (_, { tripId }) => {
      queryClient.invalidateQueries({ queryKey: ["packing", tripId] });
    },
  });
}

// ==========================================
// NOTES
// ==========================================

export function useNotes() {
  return useQuery({
    queryKey: ["notes"],
    queryFn: () => api.getNotes(),
  });
}

export function useAddNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.addNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
}

export function useUpdateNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Parameters<typeof api.updateNote>[1] }) => api.updateNote(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
}

export function useDeleteNote() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: api.deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });
}
