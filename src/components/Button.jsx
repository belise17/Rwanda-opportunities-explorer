
function Button({
  children,
  onClick,
  variant = "primary",
  type = "button",
}) {
  const baseStyles =
    "px-5 py-3 rounded-xl font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary:
      "bg-emerald-700 text-white hover:bg-emerald-800 focus:ring-emerald-500",

    secondary:
      "bg-white text-emerald-800 hover:bg-emerald-50 focus:ring-emerald-500",

    danger:
      "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant] || variants.primary}`}
    >
      {children}
    </button>
  );
}

export default Button;
