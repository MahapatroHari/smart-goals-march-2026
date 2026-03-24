import { create } from "zustand"

interface StoreState {
    count: number;
    name: string;
    isActive: boolean;
    increment: () => void;
    decrement: () => void;
    setName: (name: string) => void;
    toggleStatus: () => void;
    reset: () => void;
}

export const useStore = create<StoreState>((set) => ({
    count: 0,
    name: 'Hari Shankar',
    isActive: false,

    increment: () => {
        set((state) => ({
            count: state.count + 1,
        }))
    },
    decrement: () => {
        set((state) => ({
            count: state.count - 1,
        }))
    },
    setName: (name: string) => {
        set({ name })
    },
    toggleStatus: () => {
        set((state) => ({
            isActive: !state.isActive
        }))
    },
    reset: () => {
        set({ count: 0, name: 'Hari Shankar', isActive: false })
    },
}))
