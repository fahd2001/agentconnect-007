import { describe, expect, it } from 'vitest';
import { friendlyError, maskToken, validateCredentials } from '../app/services/rules';

describe('Validation du formulaire', () => {
  it('exige un DA de 7 chiffres puis un mot de passe', () => {
    expect(validateCredentials('', 'x')).toBe('Le DA est requis.');
    expect(validateCredentials('abc', 'x')).toBe('Le DA doit contenir 7 chiffres.');
    expect(validateCredentials('123456', 'x')).toBe('Le DA doit contenir 7 chiffres.');
    expect(validateCredentials('1234567', '')).toBe('Le mot de passe est requis.');
    expect(validateCredentials('1234567', 'demo')).toBeNull();
  });
});

describe('Messages d\'erreur', () => {
  it('traduit chaque situation en message clair', () => {
    expect(friendlyError({ status: 401 }, 'login')).toBe('DA ou mot de passe incorrect.');
    expect(friendlyError({ status: 401 }, 'profile')).toBe('Session expirée');
    expect(friendlyError({ name: 'AbortError' }, 'login')).toMatch(/trop de temps/);
    expect(friendlyError({ status: 503 }, 'profile')).toMatch(/indisponible/);
    expect(friendlyError({ status: 429 }, 'login')).toMatch(/Trop de tentatives/);
    expect(friendlyError(new TypeError('Network request failed'), 'login')).toMatch(/Pas de connexion/);
    expect(friendlyError({ status: 418 }, 'login')).toBe('Erreur lors de la connexion.');
  });

  it('ne montre jamais un jeton complet', () => {
    expect(maskToken('eyJhbGciOiJIUzI1NiJ9.abc')).toBe('eyJhbG…');
    expect(maskToken('court')).toBe('••••');
  });
});
