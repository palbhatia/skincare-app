// Little drawings of each product type, made from plain shapes so there are no image files.
import { View } from 'react-native';

const LOOK = {
  waterRinse: ['drop', '#8CC7E8', '#5DA9D3'],
  gentleCleanser: ['pump', '#FFFFFF', '#E58FA0'], foamingCleanser: ['pump', '#BFE3DD', '#3F9488'],
  benzoyl: ['tube', '#FFFFFF', '#D9462E'], adapalene: ['tube', '#F2E6FF', '#7A4FB5'], salicylic: ['dropper', '#CFE4F7', '#2F6FA8'],
  azelaic: ['tube', '#FFE3C2', '#E0862B'], niacinamide: ['dropper', '#FFFFFF', '#3F9488'], vitaminC: ['dropper', '#F5A33B', '#A85B06'],
  retinol: ['dropper', '#F3D36B', '#8E6A00'], lactic: ['dropper', '#F9D3DC', '#C24C6E'], ketoconazole: ['pump', '#5E9FD6', '#1D4E7C'],
  lightMoisturizer: ['pump', '#E6F1FB', '#5D8FC2'], richMoisturizer: ['jar', '#FFFFFF', '#5D8FC2'],
  sunscreen: ['tube', '#F0733F', '#FFFFFF'], mineralSunscreen: ['tube', '#FFFFFF', '#EE7B30'], tintedSunscreen: ['tube', '#D9A47C', '#8A5230'],
};

export default function Bottle({ step, h = 96, faded }) {
  const [shape, body, trim] = LOOK[step] || LOOK.gentleCleanser;
  const u = h / 100;
  const box = (w, height, color, extra) => <View style={{ width: w * u, height: height * u, backgroundColor: color, ...extra }} />;
  const label = <View style={{ position: 'absolute', left: '18%', right: '18%', top: '34%', height: 22 * u, backgroundColor: trim, borderRadius: 2 * u, opacity: 0.9 }} />;
  const shade = <View style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '24%', backgroundColor: '#2B1220', opacity: 0.08 }} />;
  const vessel = (w, height, r) => <View style={{ width: w * u, height: height * u, backgroundColor: body, overflow: 'hidden', ...r }}>{shade}{label}</View>;
  return (
    <View aria-hidden importantForAccessibility="no-hide-descendants" accessibilityElementsHidden style={{ height: h, alignItems: 'center', justifyContent: 'flex-end', opacity: faded ? 0.4 : 1 }}>
      {shape === 'pump' && <>
        {box(22, 6, trim, { borderRadius: 3 * u, marginRight: 10 * u })}
        {box(5, 10, trim)}
        {box(18, 7, trim, { borderTopLeftRadius: 3 * u, borderTopRightRadius: 3 * u })}
        {vessel(40, 72, { borderRadius: 7 * u, borderTopLeftRadius: 12 * u, borderTopRightRadius: 12 * u })}
      </>}
      {shape === 'tube' && <>
        {vessel(36, 68, { borderTopLeftRadius: 2 * u, borderTopRightRadius: 2 * u, borderBottomLeftRadius: 9 * u, borderBottomRightRadius: 9 * u })}
        {box(24, 15, trim, { borderBottomLeftRadius: 3 * u, borderBottomRightRadius: 3 * u })}
      </>}
      {shape === 'dropper' && <>
        {box(10, 15, '#2B1220', { borderTopLeftRadius: 5 * u, borderTopRightRadius: 5 * u })}
        {box(18, 11, trim, { borderRadius: 2 * u })}
        {vessel(36, 50, { borderRadius: 6 * u, borderTopLeftRadius: 11 * u, borderTopRightRadius: 11 * u })}
      </>}
      {shape === 'jar' && <>
        {box(52, 15, trim, { borderRadius: 3 * u })}
        {vessel(56, 38, { borderRadius: 8 * u })}
      </>}
      {shape === 'drop' && box(40, 40, body, { borderRadius: 20 * u, borderTopRightRadius: 2 * u, transform: [{ rotate: '-45deg' }], marginBottom: 12 * u })}
    </View>
  );
}
