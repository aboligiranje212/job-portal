import { useNavigate } from "react-router-dom";
import JobForm from "../components/JobForm";
import { addJob } from "../api/jobsApi";

export default function AddJob() {
  const navigate = useNavigate();

  async function handleSubmit(data) {
    await addJob(data);

    navigate("/");
  }

  return (
    <main className="max-w-3xl mx-auto py-10 px-4">
      <div className="bg-white p-8 rounded-2xl border">
        <h1 className="text-2xl font-bold mb-6">
          Add Job
        </h1>

        <JobForm onSubmit={handleSubmit} />
      </div>
    </main>
  );
}