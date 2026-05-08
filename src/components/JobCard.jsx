import { useState } from 'react';
import { Link } from 'react-router-dom';
// import {
//   Briefcase,
//   DollarSign,
//   Clock,
//   Calendar,
//   Pencil,
//   Trash2,
//   CheckCircle,
// } from 'lucide-react';

export default function JobCard({ job, onDelete }) {
  const [applied, setApplied] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleApply = () => {
    setApplied(true);
    setShowAlert(true);

    setTimeout(() => {
      setShowAlert(false);
    }, 3000);
  };

  const formattedDate = new Date(
    job.expected_joining_date
  ).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const industryColors = {
    Technology: 'bg-blue-50 text-blue-700 border-blue-200',
    Finance: 'bg-green-50 text-green-700 border-green-200',
    Healthcare: 'bg-red-50 text-red-700 border-red-200',
    Education: 'bg-amber-50 text-amber-700 border-amber-200',
    Marketing: 'bg-pink-50 text-pink-700 border-pink-200',
    Manufacturing: 'bg-orange-50 text-orange-700 border-orange-200',
    Retail: 'bg-teal-50 text-teal-700 border-teal-200',
  };

  const tagStyle =
    industryColors[job.industry] ||
    'bg-gray-50 text-gray-700 border-gray-200';

  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden flex flex-col">
      {showAlert && (
        <div className="flex items-center gap-2 bg-green-50 border-b border-green-200 px-5 py-3 text-green-700 text-sm font-medium animate-fade-in">
          <CheckCircle className="w-4 h-4 flex-shrink-0" />
          Your application has been submitted successfully!
        </div>
      )}

      <div className="p-6 flex-1 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <Briefcase className="w-6 h-6 text-blue-600" />
          </div>

          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${tagStyle}`}
          >
            {job.industry}
          </span>
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-900 leading-tight">
            {job.title}
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-2.5">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <DollarSign className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span className="font-medium text-gray-800">
              {job.payscale}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Clock className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span>
              {job.experience_required}{' '}
              {Number(job.experience_required) === 1
                ? 'year'
                : 'years'}{' '}
              experience
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4 text-gray-400 flex-shrink-0" />
            <span>Joining: {formattedDate}</span>
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 flex flex-col gap-3">
        <button
          onClick={handleApply}
          disabled={applied}
          className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
            applied
              ? 'bg-green-50 text-green-700 border border-green-200 cursor-default'
              : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98] shadow-sm'
          }`}
        >
          {applied ? 'Applied' : 'Apply Now'}
        </button>

        <div className="flex gap-2">
          <Link
            to={`/edit/${job.id}`}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-gray-200 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
            Edit
          </Link>

          {confirmDelete ? (
            <div className="flex-1 flex gap-1.5">
              <button
                onClick={() => onDelete(job.id)}
                className="flex-1 py-2 rounded-xl bg-red-600 text-white text-xs font-semibold hover:bg-red-700 transition-colors"
              >
                Confirm
              </button>

              <button
                onClick={() => setConfirmDelete(false)}
                className="flex-1 py-2 rounded-xl border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmDelete(true)}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-gray-200 text-sm font-medium text-red-600 hover:bg-red-50 hover:border-red-200 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
}