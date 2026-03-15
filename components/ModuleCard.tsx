interface ModuleCardProps {
  title: string;
  params: Record<string, string | number>;
}

export function ModuleCard({ title, params }: ModuleCardProps) {
  return (
    <div className="border border-gray-700 bg-gray-800 p-6 rounded-lg shadow-lg">
      <h3 className="text-xs uppercase tracking-wide text-gray-400 mb-3 font-semibold">
        {title}
      </h3>
      <div className="space-y-1">
        {Object.entries(params).map(([key, value]) => (
          <div key={key} className="flex justify-between text-sm font-mono">
            <span className="text-gray-500">{key}:</span>
            <span className="text-gray-200">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
