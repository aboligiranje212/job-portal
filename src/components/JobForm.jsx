import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function JobForm({ onSubmit, initialData }) {
  const navigate = useNavigate();

  const [form, setForm] = useState(
    initialData || {
      title: "",
      industry: "",
      payscale: "",
      experience_required: 0,
      expected_joining_date: "",
    }
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <input
        type="text"
        name="title"
        placeholder="Job Title"
        value={form.title}
        onChange={handleChange}
        className="w-full border rounded-xl px-4 py-3"
      />

      <input
        type="text"
        name="industry"
        placeholder="Industry"
        value={form.industry}
        onChange={handleChange}
        className="w-full border rounded-xl px-4 py-3"
      />

      <input
        type="text"
        name="payscale"
        placeholder="Payscale"
        value={form.payscale}
        onChange={handleChange}
        className="w-full border rounded-xl px-4 py-3"
      />

      <input
        type="number"
        name="experience_required"
        placeholder="Experience"
        value={form.experience_required}
        onChange={handleChange}
        className="w-full border rounded-xl px-4 py-3"
      />

      <input
        type="date"
        name="expected_joining_date"
        value={form.expected_joining_date}
        onChange={handleChange}
        className="w-full border rounded-xl px-4 py-3"
      />

      <div className="flex gap-3">
        <button className="px-6 py-3 bg-blue-600 text-white rounded-xl">
          Save
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
          className="px-6 py-3 border rounded-xl"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}