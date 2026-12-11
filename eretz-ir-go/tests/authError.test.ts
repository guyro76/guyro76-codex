import { describe, expect, it } from 'vitest';
import { humanError } from '../src/store/authStore';

describe('הודעות שגיאה בכניסה', () => {
  it('"Failed to fetch" עם אינטרנט פירושו שהשרת לא עונה, לא שאין רשת', () => {
    const text = humanError('TypeError: Failed to fetch', true);
    expect(text).toContain('השרת לא מגיב');
    expect(text).not.toContain('אין חיבור לרשת');
  });

  it('"Failed to fetch" בלי אינטרנט במכשיר מבקש לבדוק את החיבור', () => {
    expect(humanError('TypeError: Failed to fetch', false)).toContain('אין חיבור לרשת');
  });

  it('timeout ו-network מקבלים אותו טיפול', () => {
    expect(humanError('Network request failed', true)).toContain('השרת לא מגיב');
    expect(humanError('request timeout', false)).toContain('אין חיבור לרשת');
  });

  it('שגיאות מוכרות לא מושפעות מהמצב ברשת', () => {
    for (const online of [true, false]) {
      expect(humanError('Invalid login credentials', online)).toBe('המייל או הסיסמה אינם נכונים');
      expect(humanError('User already registered', online)).toContain('כבר רשום');
    }
  });

  it('שגיאה לא מוכרת נשארת הודעה כללית, בלי אנגלית טכנית', () => {
    const text = humanError('some internal error 0xDEAD', true);
    expect(text).not.toMatch(/[a-z]{3}/i);
  });
});
