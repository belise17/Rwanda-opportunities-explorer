
import { useState, useEffect } from "react";

import { seedOpportunities } from "./data/seedOpportunities";

import Button from "./components/Button";   
import Badge from "./components/Badge";
import OpportunityList from "./components/OpportunityList";
import OpportunityFilters from "./components/OpportunityFilters";
import AddOpportunityForm from "./components/AddOpportunityForm";

function App() {
  const [opportunities, setOpportunities] = useState(seedOpportunities);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [availableOnly, setAvailableOnly] = useState(false);
  const [savedOnly, setSavedOnly] = useState(false);

  // Load saved opportunities from localStorage
  const [savedIds, setSavedIds] = useState(() => {
    try {
      const saved = localStorage.getItem("savedOpportunities");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [showForm, setShowForm] = useState(false);
  const [demoStatus, setDemoStatus] = useState("ready");

  // Save favorite opportunities whenever savedIds changes
  useEffect(() => {
    localStorage.setItem(
      "savedOpportunities",
      JSON.stringify(savedIds)
    );
  }, [savedIds]);

  // Save and Unsave opportunities
  function handleToggleSave(id) {
    setSavedIds((prev) =>
      prev.includes(id)
        ? prev.filter((savedId) => savedId !== id)
        : [...prev, id]
    );
  }

  // Add a new opportunity
  function handleAddOpportunity(newOpportunity) {
    setOpportunities((prev) => [newOpportunity, ...prev]);
    setShowForm(false);
  }

  // Reset all filters
  function handleReset() {
    setSearch("");
    setCategory("All");
    setSortBy("date");
    setAvailableOnly(false);
    setSavedOnly(false);
  }

  // Search and combined filters
  const filteredOpportunities = opportunities.filter((opportunity) => {
    const searchTerm = search.trim().toLowerCase();

    const matchesSearch =
      opportunity.title.toLowerCase().includes(searchTerm) ||
      opportunity.city.toLowerCase().includes(searchTerm);

    const matchesCategory =
      category === "All" || opportunity.category === category;

    const matchesAvailability =
      !availableOnly || opportunity.availableSeats > 0;

    const matchesSaved =
      !savedOnly || savedIds.includes(opportunity.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesAvailability &&
      matchesSaved
    );
  });

  // Sort without mutating the original array
  const visibleOpportunities = [...filteredOpportunities].sort(
    (a, b) => {
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }

      if (sortBy === "seats") {
        return b.availableSeats - a.availableSeats;
      }

      return new Date(a.date) - new Date(b.date);
    }
  );

  // Dashboard statistics
  const featuredCount = opportunities.filter(
    (item) => item.featured
  ).length;

  const availableCount = opportunities.filter(
    (item) => item.availableSeats > 0
  ).length;

  // Conditional rendering
  let opportunityContent;

  if (demoStatus === "loading") {
    opportunityContent = (
      <div className="bg-white p-10 rounded-2xl text-center">
        <p className="text-lg font-semibold">
          Loading opportunities...
        </p>
      </div>
    );
  } else if (demoStatus === "error") {
    opportunityContent = (
      <div className="bg-red-50 border border-red-200 p-10 rounded-2xl text-center">
        <h3 className="text-xl font-bold text-red-700">
          Something went wrong
        </h3>
        <p className="text-red-600 mt-2">
          This is a demonstration error state.
        </p>
        <Button onClick={() => setDemoStatus("ready")}>
          Try again
        </Button>
      </div>
    );
  } else if (visibleOpportunities.length === 0) {
    opportunityContent = (
      <div className="bg-white p-10 rounded-2xl text-center border">
        <h3 className="text-xl font-bold text-slate-800">
          No opportunities found
        </h3>
        <p className="text-slate-500 mt-2">
          Try changing your search or filters.
        </p>
        <div className="mt-4">
          <Button onClick={handleReset}>
            Reset filters
          </Button>
        </div>
      </div>
    );
  } else {
    opportunityContent = (
      <OpportunityList
        opportunities={visibleOpportunities}
        savedIds={savedIds}
        onToggleSave={handleToggleSave}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-5 py-5 flex justify-between items-center">
          <h1 className="text-xl sm:text-2xl font-bold text-emerald-700">
            Rwanda Opportunities
          </h1>

          <span className="text-sm text-slate-500">
            Explore • Learn • Grow
          </span>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-5 py-10 space-y-10">

        {/* Hero Section */}
        <section className="bg-emerald-700 text-white rounded-3xl p-8 sm:p-12">
          <p className="uppercase tracking-widest text-emerald-200 text-sm font-semibold">
            Discover your next opportunity
          </p>

          <h2 className="text-3xl sm:text-5xl font-bold mt-4 max-w-2xl">
            Find Workshops, Careers and Courses Across Rwanda
          </h2>

          <p className="mt-5 text-emerald-100 max-w-xl">
            Explore opportunities, develop your skills,
            connect with people and grow your future.
          </p>

          <div className="mt-6">
            <Button
              variant="secondary"
              onClick={() =>
                document.getElementById("opportunities")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
            >
              Explore Opportunities
            </Button>
          </div>
        </section>

        {/* Statistics */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <div className="bg-white p-5 rounded-2xl shadow-sm">
            <p className="text-slate-500 text-sm">
              Total Opportunities
            </p>
            <p className="text-3xl font-bold mt-2">
              {opportunities.length}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm">
            <p className="text-slate-500 text-sm">
              Available
            </p>
            <p className="text-3xl font-bold text-emerald-600 mt-2">
              {availableCount}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm">
            <p className="text-slate-500 text-sm">
              Featured
            </p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">
              {featuredCount}
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm">
            <p className="text-slate-500 text-sm">
              Saved
            </p>
            <p className="text-3xl font-bold text-blue-600 mt-2">
              {savedIds.length}
            </p>
          </div>

        </section>

        {/* Featured opportunities */}
        {featuredCount > 0 && (
          <section>
            <div className="flex items-center gap-2 mb-3">
              <Badge color="yellow">Featured</Badge>
              <h2 className="text-xl font-bold">
                Featured Opportunities
              </h2>
            </div>
            <p className="text-slate-500">
              Discover selected opportunities across Rwanda.
            </p>
          </section>
        )}

        {/* Add opportunity */}
        <section className="space-y-4">
          {!showForm ? (
            <Button onClick={() => setShowForm(true)}>
              + Add New Opportunity
            </Button>
          ) : (
            <AddOpportunityForm
              onAddOpportunity={handleAddOpportunity}
              onCancel={() => setShowForm(false)}
            />
          )}
        </section>

        {/* Filters and opportunities */}
        <section id="opportunities" className="space-y-6">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Explore Opportunities
            </h2>
            <p className="text-slate-500 mt-1">
              Find activities that match your interests.
            </p>
          </div>

          <OpportunityFilters
            search={search}
            setSearch={setSearch}
            category={category}
            setCategory={setCategory}
            availableOnly={availableOnly}
            setAvailableOnly={setAvailableOnly}
            savedOnly={savedOnly}
            setSavedOnly={setSavedOnly}
            sortBy={sortBy}
            setSortBy={setSortBy}
            onReset={handleReset}
          />

          <p className="text-sm font-medium text-slate-600">
            Showing {visibleOpportunities.length} opportunities
          </p>

          {/* Demo state controls */}
          <div className="flex flex-wrap gap-3">
            <Button
              variant="secondary"
              onClick={() => setDemoStatus("ready")}
            >
              Ready
            </Button>

            <Button
              variant="secondary"
              onClick={() => setDemoStatus("loading")}
            >
              Demo Loading
            </Button>

            <Button
              variant="danger"
              onClick={() => setDemoStatus("error")}
            >
              Demo Error
            </Button>
          </div>

          {opportunityContent}

        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white text-center p-6 mt-12">
        <p>
          © 2026 Rwanda Opportunities Explorer.
          Discover • Learn • Grow.
        </p>
      </footer>

    </div>
  );
}

export default App;
