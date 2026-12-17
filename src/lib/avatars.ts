export interface AvatarOption {
  id: string;
  label: string;
  emoji: string;
  bg: string;
}

export const AVATAR_OPTIONS: AvatarOption[] = [
  { id: 'cat', label: 'Gatito', emoji: '🐱', bg: 'from-pink-200 via-rose-100 to-amber-100' },
  { id: 'cloud', label: 'Nube', emoji: '☁️', bg: 'from-sky-200 via-blue-100 to-purple-100' },
  { id: 'star', label: 'Estrella', emoji: '⭐', bg: 'from-amber-200 via-yellow-100 to-orange-100' },
  { id: 'bunny', label: 'Conejita', emoji: '🐰', bg: 'from-fuchsia-200 via-pink-100 to-rose-100' },
  { id: 'bear', label: 'Osito', emoji: '🐻', bg: 'from-orange-200 via-amber-100 to-yellow-100' },
  { id: 'fox', label: 'Zorrito', emoji: '🦊', bg: 'from-rose-200 via-orange-100 to-amber-100' },
];

export const DEFAULT_AVATAR_ID = AVATAR_OPTIONS[0].id;

export function isValidAvatarId(id: string): boolean {
  return AVATAR_OPTIONS.some((option) => option.id === id);
}

export function getAvatarOption(id?: string | null): AvatarOption {
  return AVATAR_OPTIONS.find((option) => option.id === id) ?? AVATAR_OPTIONS[0];
}
