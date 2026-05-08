import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import { ChevronLeft } from 'lucide-react';

// import { supabase } from '../lib/supabase';
import JobForm from '../components/JobForm';

export default function AddJob() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState(null);

  const handleSubmit = async (data) => {
    setLoading(true);
    setError(null);

    const { error: err } = await supabase
      .from('jobs')
      .insert([data]);

    setLoading(false);

    if (err) {
      setError(
        'Failed to post job. Please try again.'
      );
    } else {
      navigate('/');
    }
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <button
        onClick={() => navigate('/')}
        className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        Back to Jobs
      </button>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Post a New Job
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Fill in the details to publish your
            job listing.
          </p>
        </div>

        <JobForm
          onSubmit={handleSubmit}
          loading={loading}
          error={error}
          mode="add"
        />
      </div>
    </main>
  );
}