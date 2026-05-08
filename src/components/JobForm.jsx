import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
//import { Save, X } from 'lucide-react';

const INDUSTRIES = [
  'Technology',
  'Finance',
  'Healthcare',
  'Education',
  'Marketing',
  'Manufacturing',
  'Retail',
  'Consulting',
  'Media & Entertainment',
  'Real Estate',
  'Logistics',
  'Other',
];

const emptyForm = {
  title: '',
  industry: '',
  payscale: '',
  experience_required: 0,
  expected_joining_date: '',
};

export default function JobForm({
  initialData,
  onSubmit,
  loading,
  error,
  mode,
}) {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialData || emptyForm);

  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};

    if (!form.title.trim()) {
      errs.title = 'Job title is required.';
    }

    if (!form.industry) {
      errs.industry = 'Please select an industry.';
    }

    if (!form.payscale.trim()) {
      errs.payscale = 'Payscale is required.';
    }

    if (form.experience_required < 0) {
      errs.experience_required =
        'Experience cannot be negative.';
    }

    if (!form.expected_joining_date) {
      errs.expected_joining_date =
        'Joining date is required.';
    }

    setFieldErrors(errs);

    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        name === 'experience_required'
          ? parseFloat(value) || 0
          : value,
    }));

    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    await onSubmit(form);
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6"
    >
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field
          label="Job Title"
          required
          error={fieldErrors.title}
        >
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="e.g. Senior Frontend Engineer"
            className={inputClass(!!fieldErrors.title)}
          />
        </Field>

        <Field
          label="Industry"
          required
          error={fieldErrors.industry}
        >
          <select
            name="industry"
            value={form.industry}
            onChange={handleChange}
            className={inputClass(!!fieldErrors.industry)}
          >
            <option value="">Select an industry</option>

            {INDUSTRIES.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Payscale"
          required
          error={fieldErrors.payscale}
        >
          <input
            type="text"
            name="payscale"
            value={form.payscale}
            onChange={handleChange}
            placeholder="e.g. $80,000 - $120,000 / year"
            className={inputClass(!!fieldErrors.payscale)}
          />
        </Field>

        <Field
          label="Experience Required (years)"
          required
          error={fieldErrors.experience_required}
        >
          <input
            type="number"
            name="experience_required"
            value={form.experience_required}
            onChange={handleChange}
            min={0}
            step={0.5}
            className={inputClass(
              !!fieldErrors.experience_required
            )}
          />
        </Field>

        <Field
          label="Expected Joining Date"
          required
          error={fieldErrors.expected_joining_date}
          className="md:col-span-2"
        >
          <input
            type="date"
            name="expected_joining_date"
            value={form.expected_joining_date}
            onChange={handleChange}
            className={inputClass(
              !!fieldErrors.expected_joining_date
            )}
          />
        </Field>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          <Save className="w-4 h-4" />

          {loading
            ? 'Saving...'
            : mode === 'add'
            ? 'Post Job'
            : 'Save Changes'}
        </button>

        <button
          type="button"
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-6 py-2.5 border border-gray-200 text-sm font-medium text-gray-600 rounded-xl hover:bg-gray-50 transition-colors"
        >
          <X className="w-4 h-4" />
          Cancel
        </button>
      </div>
    </form>
  );
}

function inputClass(hasError) {
  return [
    'w-full px-4 py-2.5 rounded-xl border text-sm text-gray-900 bg-white',
    'focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent',
    'placeholder:text-gray-400 transition-shadow',
    hasError
      ? 'border-red-400 bg-red-50'
      : 'border-gray-200 hover:border-gray-300',
  ].join(' ');
}

function Field({
  label,
  required,
  error,
  children,
  className = '',
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label className="text-sm font-medium text-gray-700">
        {label}

        {required && (
          <span className="text-red-500 ml-0.5">*</span>
        )}
      </label>

      {children}

      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}