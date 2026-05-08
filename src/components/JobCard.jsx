import { useState } from "react";
import { Link } from "react-router-dom";

export default function JobCard({ job, onDelete }) {
  const [applied, setApplied] = useState(false);

  const formattedDate = new Date(
    job.expected_joining_date
  ).toLocaleDateString();

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="text-3xl">💼</div>

        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
          {job.industry}
        </span>
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-900">
          {job.title}
        </h2>
      </div>

      <div className="space-y-2 text-sm text-gray-600">
        <p>💰 {job.payscale}</p>
        <p>
          ⏰ {job.experience_required} years experience
        </p>
        <p>📅 Joining: {formattedDate}</p>
      </div>

      <button
        onClick={() => setApplied(true)}
        disabled={applied}
        className={`w-full py-2.5 rounded-xl font-semibold transition ${
          applied
            ? "bg-green-100 text-green-700"
            : "bg-blue-600 text-white hover:bg-blue-700"
        }`}
      >
        {applied ? "Applied" : "Apply Now"}
      </button>

      <div className="flex gap-2">
        <Link
          to={`/edit/${job.id}`}
          className="flex-1 text-center py-2 rounded-xl border border-gray-200 hover:bg-gray-50"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(job.id)}
          className="flex-1 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50"
        >
          Delete
        </button>
      </div>
    </div>
  );
}