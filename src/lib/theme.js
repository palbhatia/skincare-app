// Colours, fonts and spacing. Change the look of the whole app here.
import { useMemo } from 'react';
import { useColorScheme } from 'react-native';

const light = {
  scheme: 'light', bg: '#FFFFFF', card: '#FFF6F5', text: '#2B1220', muted: '#6E5562', faint: '#8F7884', border: '#F0DADB',
  primary: '#7A1F4B', onPrimary: '#FFFFFF', soft: '#FBE3E4', hero: '#F7C9CB', heroText: '#3B1028',
  am: '#FFCF5C', amText: '#3B2606', pm: '#3B2256', pmText: '#F6EEFF',
  good: '#1F6B4F', goodSoft: '#DDF1E7', careful: '#8A4B00', carefulSoft: '#FFECCB', bad: '#A3192E', badSoft: '#FFDFE1',
};
const dark = {
  scheme: 'dark', bg: '#1B0D16', card: '#2A1722', text: '#FBEFF3', muted: '#CDB3BF', faint: '#A58A97', border: '#432936',
  primary: '#F59DB2', onPrimary: '#33101F', soft: '#3D1F2E', hero: '#6A2145', heroText: '#FFEAF0',
  am: '#F2BE45', amText: '#2E1D04', pm: '#5A3A80', pmText: '#F6EEFF',
  good: '#8FDDB9', goodSoft: '#16372A', careful: '#FFC979', carefulSoft: '#40290A', bad: '#FF9CA8', badSoft: '#4A1720',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };
export const radius = { sm: 10, md: 14, lg: 20, pill: 999 };
export const font = { head: 'Gabarito_700Bold', headMid: 'Gabarito_600SemiBold' };

export const useColors = () => (useColorScheme() === 'dark' ? dark : light);
export function useStyles(make) {
  const colors = useColors();
  return useMemo(() => make(colors), [colors, make]);
}
