interface ArrowIconProps {
  diagonal?: boolean;
}

export function ArrowIcon({ diagonal = false }: ArrowIconProps) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={diagonal ? 'M5 19 19 5M5 5h14v14' : 'M4 12h16m-6-6 6 6-6 6'}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StarIcon() {
  return (
    <svg className="title-star" width="73" height="73" viewBox="0 0 80 80" aria-hidden="true">
      <path
        d="m35 2 10 0-1 25L61 9l7 7-18 18 25-1v10l-25-1 18 18-7 7-17-18 1 25H35l1-25-18 18-7-7 18-18-25 1V33l25 1L11 16l7-7 18 18z"
        fill="currentColor"
      />
    </svg>
  );
}

