// Règles sans dépendance à NativeScript : testées avec Vitest (tests/rules.test.ts).

/** Le DA (numéro d'étudiant) compte exactement 7 chiffres. */
export function validateCredentials(da: string, password: string): string | null {
  if (!da) return 'Le DA est requis.';
  if (!/^\d{7}$/.test(da)) return 'Le DA doit contenir 7 chiffres.';
  if (!password) return 'Le mot de passe est requis.';
  return null;
}

/**
 * Message à montrer à l'utilisateur selon l'erreur.
 * On n'affiche jamais le corps brut de la réponse : il peut contenir du HTML ou des détails techniques.
 */
export function friendlyError(err: { status?: number; name?: string } | null | undefined, context: 'login' | 'profile'): string {
  const status = err?.status;
  if (err?.name === 'AbortError' || status === 408) return 'Le serveur met trop de temps à répondre. Réessayez.';
  if (status === 401) return context === 'login' ? 'DA ou mot de passe incorrect.' : 'Session expirée';
  if (status === 429) return 'Trop de tentatives. Patientez une minute.';
  if (status !== undefined && status >= 500) return 'Le serveur est indisponible pour le moment.';
  if (status === undefined) return 'Pas de connexion Internet. Vérifiez votre réseau.';
  return context === 'login' ? 'Erreur lors de la connexion.' : 'Erreur lors de la récupération du profil.';
}

/** Masque le jeton dans les journaux : seuls les premiers caractères restent visibles. */
export const maskToken = (token: string) => (token.length <= 8 ? '••••' : `${token.slice(0, 6)}…`);
