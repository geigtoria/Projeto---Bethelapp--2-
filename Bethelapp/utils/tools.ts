const nomesDoMeio = ['da', 'de', 'do', 'das', 'dos'];

export function getInitialsName(fullName: string | undefined | null): string {
  if (!fullName) return '';
  
  const names = fullName.split(' ').filter(name => !nomesDoMeio.includes(name.toLowerCase()));
  if (names.length === 0) return '';
  if (names.length === 1) return names[0].charAt(0).toUpperCase();

  const initials = names.slice(0, 2).map(name => name.charAt(0).toUpperCase());

  return initials.join('');
}