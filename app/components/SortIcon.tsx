export default function SortIcon() {
  const iconColor = "#a0a0a0";

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ minWidth: 16 }}
    >
      <path
        d="M12 5l-6 6h12l-6-6z"
        fill={ iconColor}
      />
      <path
        d="M12 19l6-6H6l6 6z"
        fill={iconColor}
      />
    </svg>
  );
}