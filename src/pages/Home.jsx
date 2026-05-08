import {
    useState,
    useEffect,
    useCallback,
  } from 'react';
  
  import { Link } from 'react-router-dom';
  
  import {
    Search,
    PlusCircle,
    Briefcase,
    SlidersHorizontal,
  } from 'lucide-react';
  
//   import { supabase } from '../lib/supabase';
  
  import JobCard from '../components/JobCard';
  
  export default function Home() {
    const [jobs, setJobs] = useState([]);
  
    const [loading, setLoading] = useState(true);
  
    const [error, setError] = useState(null);
  
    const [search, setSearch] = useState('');
  
    const [industryFilter, setIndustryFilter] =
      useState('');
  
    const fetchJobs = useCallback(async () => {
      setLoading(true);
  
      setError(null);
  
      const { data, error: err } = await supabase
        .from('jobs')
        .select('*')
        .order('created_at', {
          ascending: false,
        });
  
      if (err) {
        setError(
          'Failed to load jobs. Please try again.'
        );
      } else {
        setJobs(data || []);
      }
  
      setLoading(false);
    }, []);
  
    useEffect(() => {
      fetchJobs();
    }, [fetchJobs]);
  
    const handleDelete = async (id) => {
      const { error: err } = await supabase
        .from('jobs')
        .delete()
        .eq('id', id);
  
      if (err) {
        setError(
          'Failed to delete job. Please try again.'
        );
      } else {
        setJobs((prev) =>
          prev.filter((j) => j.id !== id)
        );
      }
    };
  
    const industries = Array.from(
      new Set(jobs.map((j) => j.industry))
    ).sort();
  
    const filtered = jobs.filter((job) => {
      const matchesSearch =
        job.title
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        job.industry
          .toLowerCase()
          .includes(search.toLowerCase());
  
      const matchesIndustry = industryFilter
        ? job.industry === industryFilter
        : true;
  
      return matchesSearch && matchesIndustry;
    });
  
    return (
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Hero */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">
            Find Your Next{' '}
            <span className="text-blue-600">
              Opportunity
            </span>
          </h1>
  
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Browse open positions and take the next
            step in your career.
          </p>
        </div>
  
        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
  
            <input
              type="text"
              placeholder="Search by title or industry..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
  
          <div className="relative">
            <SlidersHorizontal className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
  
            <select
              value={industryFilter}
              onChange={(e) =>
                setIndustryFilter(e.target.value)
              }
              className="pl-10 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white appearance-none min-w-[180px]"
            >
              <option value="">
                All Industries
              </option>
  
              {industries.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>
        </div>
  
        {/* Stats bar */}
        {!loading && !error && (
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-gray-500">
              Showing{' '}
              <span className="font-semibold text-gray-700">
                {filtered.length}
              </span>{' '}
              of{' '}
              <span className="font-semibold text-gray-700">
                {jobs.length}
              </span>{' '}
              job
              {jobs.length !== 1 ? 's' : ''}
            </p>
  
            <Link
              to="/add"
              className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              Post a Job
            </Link>
          </div>
        )}
  
        {/* Content */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-5 py-4 rounded-xl mb-6">
            {error}
          </div>
        )}
  
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map(
              (_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-gray-200 h-72 animate-pulse"
                />
              )
            )}
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center">
              <Briefcase className="w-8 h-8 text-gray-400" />
            </div>
  
            <div>
              <p className="text-lg font-semibold text-gray-700">
                No jobs found
              </p>
  
              <p className="text-sm text-gray-400 mt-1">
                {jobs.length === 0
                  ? 'Be the first to post a job!'
                  : 'Try adjusting your search or filter.'}
              </p>
            </div>
  
            {jobs.length === 0 && (
              <Link
                to="/add"
                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition-colors shadow-sm"
              >
                <PlusCircle className="w-4 h-4" />
                Post First Job
              </Link>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </main>
    );
  }