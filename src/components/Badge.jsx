
function Badge({ children, color = "emerald" }) {
  const colors = {
    emerald: "bg-emerald-100 text-emerald-700",
    yellow: "bg-yellow-100 text-yellow-700",
    red: "bg-red-100 text-red-700",
    blue: "bg-blue-100 text-blue-700",
    rose: "bg-rose-100 text-rose-700",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
        colors[color] || colors.emerald
      }`}
    >
      {children}
    </span>
  );
}

export default Badge;
