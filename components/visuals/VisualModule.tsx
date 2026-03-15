interface VisualModuleProps {
  title: string;
  children: React.ReactNode;
  params?: Record<string, string | number>;
}

export function VisualModule({ title, children, params }: VisualModuleProps) {
  return (
    <div className="border border-gray-700 bg-gray-800 rounded-lg shadow-lg overflow-hidden">
      <div className="px-6 pt-6 pb-3">
        <h3 className="text-xs uppercase tracking-wide text-gray-400 font-semibold">
          {title}
        </h3>
      </div>

      <div className="px-6 pb-6">
        {children}
      </div>

      {params && (
        <div className="px-6 pb-6 pt-0">
          <div className="space-y-1 text-xs font-mono opacity-60">
            {Object.entries(params).map(([key, value]) => (
              <div key={key} className="flex justify-between">
                <span className="text-gray-500">{key}:</span>
                <span className="text-gray-300">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
