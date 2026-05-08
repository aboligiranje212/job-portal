import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
// import { ChevronLeft } from 'lucide-react';

// import { supabase } from '../lib/supabase';
import JobForm from '../components/JobForm';

export default function EditJob() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [initialData, setInitialData] = useState(null);

  const [loading, setLoading] = useState(false);

  const [fetchLoading, setFetchLoading] =
    useState(true);

  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJob = async () => {
      if (!id) return;

      const { data, error: err } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', id)
        .maybeSingle();

      setFetchLoading(false);

      if (err || !data) {
        setError('Job not found.');
        return;
      }

      const {
        title,
        industry,
        payscale,
        experience_required,
        expected_joining_date,
      } = data;

      setInitialData({
        title,
        industry,
        payscale,
        experience_required,
        expected_joining_date,
      });
    };

    fetchJob();
  }, [id]);

  const handleSubmit = async (data) => {
    if (!id) return;

    setLoading(true);

    setError(null);

    const { error: err } = await supabase
      .from('jobs')
      .update(data)
      .eq('id', id);

    setLoading(false);

    if (err) {
      setError(
        'Failed to update job. Please try again.'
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
            Edit Job
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Update the job listing details below.
          </p>
        </div>

        {fetchLoading ? (
          <div className="space-y-4">
            {Array.from({ length: 5 }).map(
              (_, i) => (
                <div
                  key={i}
                  className="h-11 bg-gray-100 rounded-xl animate-pulse"
                />
              )
            )}
          </div>
        ) : error && !initialData ? (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl">
            {error}
          </div>
        ) : initialData ? (
          <JobForm
            initialData={initialData}
            onSubmit={handleSubmit}
            loading={loading}
            error={error}
            mode="edit"
          />
        ) : null}
      </div>
    </main>
  );
}