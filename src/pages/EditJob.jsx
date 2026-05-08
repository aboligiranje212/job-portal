import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import JobForm from "../components/JobForm";

import {
  getJob,
  updateJob,
} from "../api/jobsApi";

export default function EditJob() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [job, setJob] = useState(null);

  useEffect(() => {
    loadJob();
  }, []);

  async function loadJob() {
    const data = await getJob(id);
    setJob(data);
  }

  async function handleSubmit(data) {
    await updateJob(id, data);

    navigate("/");
  }

  if (!job) return <p>Loading...</p>;

  return (
    <main className="max-w-3xl mx-auto py-10 px-4">
      <div className="bg-white p-8 rounded-2xl border">
        <h1 className="text-2xl font-bold mb-6">
          Edit Job
        </h1>

        <JobForm
          initialData={job}
          onSubmit={handleSubmit}
        />
      </div>
    </main>
  );
}