import { Link } from "react-router-dom";

export default function JobCard({ job }) {
  return (
    <div className="p-6 rounded-xl shadow-md bg-gray-50 border border-gray-200 hover:shadow-lg transition-shadow flex flex-col justify-between h-full">
      <div>
        <h3 className="text-2xl font-bold mb-2 text-green-900">{job.title}</h3>
        <p className="text-gray-800 mb-2 text-base leading-relaxed">{job.description}</p>
        <span className="text-sm text-green-600 block mb-4 italic">{job.location}</span>
      </div>
      <Link
        to={`/apply/${job._id}`}
        className="mt-auto inline-block bg-green-700 text-white px-5 py-3 rounded-lg hover:bg-green-800 text-center font-medium"
      >
        Apply
      </Link>
    </div>
  );
}
