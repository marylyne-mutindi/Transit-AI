import { Upload } from "lucide-react";

function UploadDataset() {
  return (
    <div>
      <h1 className="text-4xl font-bold">Upload Dataset</h1>
      <p className="text-slate-300 mt-2">
        Upload CSV files for future model training.
      </p>

      <div className="mt-8 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-10 text-center">
        <Upload size={70} className="mx-auto text-emerald-300 mb-5" />
        <h2 className="text-2xl font-bold">Drop your CSV dataset here</h2>
        <p className="text-slate-300 mt-2">Supported format: .csv</p>

        <input type="file" className="mt-8" />

        <button className="block mx-auto mt-8 px-8 py-4 rounded-2xl bg-emerald-400 text-slate-950 font-bold">
          Upload Dataset
        </button>
      </div>
    </div>
  );
}

export default UploadDataset;