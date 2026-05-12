import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface AuditToolInput {
  id: string;
  toolName: string;
  currentPlan: string;
  monthlySpend: number;
  seats: number;
}

export interface LeadInput {
  email: string;
  companyName?: string;
  role?: string;
}

interface AuditState {
  tools: AuditToolInput[];
  teamSize: number;
  primaryUseCase: 'coding' | 'writing' | 'research' | 'data' | 'mixed';
  lead: LeadInput | null;
  addTool: (tool: AuditToolInput) => void;
  removeTool: (id: string) => void;
  updateTool: (id: string, updates: Partial<AuditToolInput>) => void;
  setTeamSize: (size: number) => void;
  setPrimaryUseCase: (useCase: AuditState['primaryUseCase']) => void;
  setLead: (lead: LeadInput) => void;
  reset: () => void;
}

export const useAuditStore = create<AuditState>()(
  persist(
    (set) => ({
      tools: [],
      teamSize: 1,
      primaryUseCase: 'coding',
      lead: null,
      addTool: (tool) => set((state) => ({ tools: [...state.tools, tool] })),
      removeTool: (id) => set((state) => ({ tools: state.tools.filter((t) => t.id !== id) })),
      updateTool: (id, updates) => set((state) => ({
        tools: state.tools.map((t) => (t.id === id ? { ...t, ...updates } : t))
      })),
      setTeamSize: (size) => set({ teamSize: size }),
      setPrimaryUseCase: (useCase) => set({ primaryUseCase: useCase }),
      setLead: (lead) => set({ lead }),
      reset: () => set({ tools: [], teamSize: 1, primaryUseCase: 'coding', lead: null })
    }),
    {
      name: 'audit-storage',
    }
  )
);
