import { comparePriority, priorityConfig } from '@/config/priorities';
import enUsCommon from '@/i18n/locales/en-US/common.json';
import ptBrCommon from '@/i18n/locales/pt-BR/common.json';
import { colors } from '@/theme';
import { PRIORITIES } from '@/types/priority';

describe('priorityConfig', () => {
  it('covers every priority level', () => {
    for (const priority of PRIORITIES) {
      expect(priorityConfig[priority]).toBeDefined();
    }
  });

  it('points every priority to an existing color token', () => {
    for (const priority of PRIORITIES) {
      expect(colors[priorityConfig[priority].colorToken]).toBeDefined();
    }
  });

  it('has a translated label in every supported locale', () => {
    for (const priority of PRIORITIES) {
      expect(ptBrCommon.priority[priority]).toEqual(expect.any(String));
      expect(enUsCommon.priority[priority]).toEqual(expect.any(String));
    }
  });

  it('sorts by severity, most severe first', () => {
    const shuffled = ['normal', 'critical', 'optional', 'urgent', 'important'] as const;
    const sorted = [...shuffled].sort(comparePriority);
    expect(sorted).toEqual(['critical', 'urgent', 'important', 'normal', 'optional']);
  });
});
