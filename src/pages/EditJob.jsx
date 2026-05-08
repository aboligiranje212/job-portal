import { useParams } from "react-router-dom";
import JobForm from "../components/JobForm";
import jobs from "../data/jobs";

export default function EditJob() {
  const { id } = useParams();

  const job = jobs.find((j) => j.id === Number(id));

  const handleSubmit = (data) => {
    console.log(data);
    alert("Job Updated");
  };

  return (
    <main className="max-w-3xl mx-auto py-10 px-4">
      <div className="bg-white border rounded-2xl p-8">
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