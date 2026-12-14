export default function BotanicalMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <path d="M16 27V14" />
      <path d="M16 19C8.5 19 5 15 5 8c7 0 11 3.5 11 11Z" />
      <path d="M16 15C16 8.5 20 5 27 5c0 7-3.5 10-11 10Z" />
      <path d="M11 27h10" />
    </svg>
  );
}
