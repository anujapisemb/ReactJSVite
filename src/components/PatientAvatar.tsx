interface PatientAvatarProps {
  name: string;
}

function PatientAvatar({ name }: PatientAvatarProps) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-xs font-semibold text-primary-600">
      {initials}
    </span>
  );
}

export default PatientAvatar;
