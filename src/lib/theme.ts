export const colors = {
  background: '#FBF7F2',
  card: '#FFFFFF',
  text: '#2B1D14',
  muted: '#7A6A5E',
  border: '#EADFD3',
  primary: '#C2410C', // terracotta
  primarySoft: '#FDEBDD',
  success: '#15803D',
  successSoft: '#DCFCE7',
  danger: '#B91C1C',
  dangerSoft: '#FEE2E2',
};

/** The dark fade behind white text on photos. */
export const photoFade = ['transparent', 'rgba(20,10,4,0.82)'] as const;

export const countOf = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
