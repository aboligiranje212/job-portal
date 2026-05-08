import JobForm from "../components/JobForm";

export default function AddJob() {
  const handleSubmit = (data) => {
    console.log(data);
    alert("Job Added");
  };

  return (
    <main className="max-w-3xl mx-auto py-10 px-4">
      <div className="bg-white border rounded-2xl p-8">
        <h1 className="text-2xl font-bold mb-6">
          Add New Job
        </h1>

        <JobForm onSubmit={handleSubmit} />
      </div>
    </main>
  );
}