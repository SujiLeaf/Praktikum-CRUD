import { createContext, useContext, useReducer, ReactNode } from 'react';

type State = number[];
type Action = { type: 'toggle'; id: number };

const reducer = (state: State, action: Action): State =>
  state.includes(action.id)
    ? state.filter(i => i !== action.id)
    : [...state, action.id];

const Ctx = createContext<{ favs: State; dispatch: React.Dispatch<Action> } | null>(null);

export function FavoriteProvider({ children }: { children: ReactNode }) {
  const [favs, dispatch] = useReducer(reducer, []);
  return <Ctx.Provider value={{ favs, dispatch }}>{children}</Ctx.Provider>;
}

export const useFavorites = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error('Bungkus dengan FavoriteProvider');
  return c;
}