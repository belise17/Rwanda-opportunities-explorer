
import { useState } from "react";

function AddOpportunityForm({ onAddOpportunity, onCancel }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "Workshops",
    city: "",
    date: "",
    description: "",
    capacity: 30,
    availableSeats: 30,
    price: 0,
    featured: false,
  });

  function handleChange(e) {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : type === "number"
            ? Number(value)
            : value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newOpportunity = {
      ...formData,
      id: Date.now(),
    };

    onAddOpportunity(newOpportunity);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
    >
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Add New Opportunity
        </h2>
        <p className="text-slate-500 mt-1">
          Fill in the details below.
        </p>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">
          Opportunity Title
        </label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
          placeholder="Enter opportunity title"
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-2">
            Category
          </label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border rounded-xl p-3 bg-white"
          >
            <option>Workshops</option>
            <option>Career Events</option>
            <option>Community Activities</option>
            <option>Short Courses</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            City
          </label>
          <input
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            placeholder="e.g. Kigali"
            className="w-full border rounded-xl p-3"
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-2">
            Date
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Capacity
          </label>
          <input
            type="number"
            name="capacity"
            min="1"
            value={formData.capacity}
            onChange={handleChange}
            required
            className="w-full border rounded-xl p-3"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">
            Available Seats
          </label>
          <input
            type="number"
            name="availableSeats"
            min="0"
            max={formData.capacity}
            value={formData.availableSeats}
            onChange={handleChange}
            required
            className="w-full border rounded-xl p-3"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">
          Price (RWF)
        </label>
        <input
          type="number"
          name="price"
          min="0"
          value={formData.price}
          onChange={handleChange}
          required
          className="w-full border rounded-xl p-3"
        />
      </div>

      <div>
        <label className="block text-sm font-semibold mb-2">
          Description
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="4"
          placeholder="Describe this opportunity..."
          className="w-full border rounded-xl p-3"
        />
      </div>

      <label className="flex items-center gap-3 text-sm font-medium">
        <input
          type="checkbox"
          name="featured"
          checked={formData.featured}
          onChange={handleChange}
          className="w-4 h-4 accent-emerald-600"
        />
        Mark as Featured
      </label>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-800"
        >
          Add Opportunity
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="border border-slate-300 px-6 py-3 rounded-xl font-semibold hover:bg-slate-100"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default AddOpportunityForm;
