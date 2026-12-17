import { getAvatarOption } from '@/lib/avatars';

export interface StudentAvatarProps {
  avatarId?: string | null;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZES = {
  sm: 'h-10 w-10 text-xl',
  md: 'h-14 w-14 text-3xl',
  lg: 'h-20 w-20 text-4xl',
} as const;

export default function StudentAvatar({ avatarId, size = 'md', className }: StudentAvatarProps) {
  const option = getAvatarOption(avatarId);
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${option.bg} shadow-inner ${SIZES[size]} ${className ?? ''}`}
    >
      {option.emoji}
    </span>
  );
}
