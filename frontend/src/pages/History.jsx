function History() {
  const records = [
    ["CBD - Githurai", "KES 28,500", "High Demand"],
    ["CBD - Ruaka", "KES 19,200", "Medium Demand"],
    ["CBD - Rongai", "KES 34,800", "High Demand"],
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold">Prediction History</h1>
      <p className="text-slate-300 mt-2">
        Recent AI prediction records.
      </p>

      <div className="mt-8 bg-slate-950/80 border border-white/10 rounded-3xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-white/10">
            <tr>
              <th className="text-left p-5">Route</th>
              <th className="text-left p-5">Revenue</th>
              <th className="text-left p-5">Demand</th>
            </tr>
          </thead>
          <tbody>
            {records.map((row, index) => (
              <tr key={index} className="border-t border-white/10">
                <td className="p-5">{row[0]}</td>
                <td className="p-5 text-emerald-300 font-bold">{row[1]}</td>
                <td className="p-5">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default History;