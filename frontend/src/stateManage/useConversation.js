import { create } from 'zustand'

const useConversation = create((set) => ({
  // initial value null as when browser opens no value must be selected
  selectedConversation: null,
  // in selected conversation we will have user whose chat we have opened
  setSelectedConversation: (selectedConversation) => set({ selectedConversation }),
  messages:[],
  setMessages: (messages)=>set({messages})
}))

export default useConversation;
