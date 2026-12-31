import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
type Mode = 'light'|'dark'|'auto';
const Ctx = createContext<any>(null);
export function ThemeProvider({children}: any) {
 const system = useColorScheme();
 const [mode,setMode] = useState<Mode>('auto');
 const dark = mode==='dark' || (mode==='auto' && system==='dark');
 const colors = useMemo(()=> dark
  ? {bg:'#171B20',card:'#252B32',text:'#F4F5F6',muted:'#ADB5BE',border:'#343B44'}
  : {bg:'#FFFFFF',card:'#F3F5F3',text:'#202720',muted:'#68736B',border:'#E1E7E1'},[dark]);
 return <Ctx.Provider value={{mode,setMode,colors}}>{children}</Ctx.Provider>;
}
export const useTheme=()=>useContext(Ctx);
