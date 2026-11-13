
function OpportunityCard({
  opportunity,
  isSaved,
  onToggleSave,
}) {
  const formattedDate = new Date(
    opportunity.date + "T00:00:00"
  ).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow overflow-hidden">

      <div className="p-6">

        {/* Category and Featured */}
        <div className="flex justify-between items-center gap-3 mb-4">
          <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-semibold">
            {opportunity.category}
          </span>

          {opportunity.featured && (
            <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
              Featured
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-slate-900">
          {opportunity.title}
        </h3>

        {/* Description */}
        <p className="text-slate-500 text-sm mt-3 leading-relaxed">
          {opportunity.description}
        </p>

        {/* Details */}
        <div className="mt-5 space-y-3 text-sm">

          <div className="flex items-center gap-2 text-slate-600">
            <span>📍</span>
            <span>{opportunity.city}</span>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <span>📅</span>
            <span>{formattedDate}</span>
          </div>

          <div className="flex items-center gap-2 text-slate-600">
            <span>💰</span>
            <span>
              {opportunity.price === 0
                ? "Free"
                : `${opportunity.price.toLocaleString()} RWF`}
            </span>
          </div>

        </div>

        {/* Available Seats */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex justify-between items-center">

          <span className="text-sm text-slate-500">
            Available seats
          </span>

          <span
            className={`text-sm font-bold ${
              opportunity.availableSeats > 0
                ? "text-emerald-600"
                : "text-red-600"
            }`}
          >
            {opportunity.availableSeats > 0
              ? `${opportunity.availableSeats} seats`
              : "Fully Booked"}
          </span>

        </div>

        {/* Save Button */}
        <button
          onClick={() => onToggleSave(opportunity.id)}
          className={`w-full mt-5 py-3 rounded-xl font-semibold transition-colors ${
            isSaved
              ? "bg-rose-100 text-rose-700 hover:bg-rose-200"
              : "bg-emerald-700 text-white hover:bg-emerald-800"
          }`}
        >
          {isSaved ? "♥ Saved" : "♡ Save Opportunity"}
        </button>

      </div>
    </article>
  );
}

export default OpportunityCard;
