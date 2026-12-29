import type { TargetPhrase } from './languages';

const NAME_REPLACEMENTS: [RegExp, string][] = [
  [/Bastian/g, 'Ricky'], [/Bas-ti-an/gi, 'Ri-ki'], [/Ba-seu-ti-an/gi, 'Ri-ki'], [/Bas-ti-yan/gi, 'Ri-ki'], [/Baas-ti-yan/gi, 'Ri-ki'],
  [/Бастиан/g, 'Рики'], [/바스티안/g, '리키'], [/バスティアン/g, 'リッキー'], [/باستيان/g, 'ريكي'],
  [/बास्टियन/g, 'रिकी'], [/บาสเตียน/g, 'ริกกี้'], [/巴斯蒂安/g, '里基'], [/Bāsītì'ān/g, 'Lǐjī'],
];

export const hobbiesGreetingFor = (targetCode: string, pack: TargetPhrase[] | null): string => {
  if (targetCode === 'en') return "Hi! I'm Ricky 👋";
  const translated = pack?.find((phrase) => phrase.id === 'introduce')?.text ?? "Hi! I'm Ricky 👋";
  return NAME_REPLACEMENTS.reduce((text, [pattern, name]) => text.replace(pattern, name), translated);
};
