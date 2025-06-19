import { create } from 'zustand';

interface isSaveState {
  isSave: boolean;
  setIsSave: (e: boolean) => void;
  nextStepGlobal: boolean
  setNextStepGlobal: (e: boolean) => void
}

interface nextStepProp {
  allowSave: boolean
  setAllowSave: (e: boolean) => void
}

const useIsSave = create<isSaveState>((set) => ({
  isSave: false,
  setIsSave: (e: boolean) => set(() => ({ isSave: e })),
  nextStepGlobal: false,
  setNextStepGlobal: (e: boolean) => set(() => ({ nextStepGlobal: e })),
}));

export default useIsSave;


export const nextStep = create<nextStepProp>((set) => ({
  allowSave: false,
  setAllowSave: (e: boolean) => set(() => ({ allowSave: e })),
}))