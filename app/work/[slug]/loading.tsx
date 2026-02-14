const WorkLoading = () => {
  return (
    <div className="animate-pulse pt-18.25 pb-16 md:pt-26.5 lg:pt-31.5 lg:pb-31.5">
      {/* Back link skeleton */}
      <div className="bg-bg-soft mb-10 h-4 w-24 rounded" />

      {/* Header */}
      <div className="mb-10 md:mb-14">
        <div className="bg-bg-soft mb-3 h-3 w-32 rounded" />
        <div className="bg-bg-soft mb-3 h-12 w-3/4 rounded-lg xl:h-16" />
        <div className="bg-bg-soft h-6 w-1/2 rounded" />

        {/* Meta row */}
        <div className="border-border mt-8 grid grid-cols-2 gap-6 border-t pt-8 sm:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i}>
              <div className="bg-bg-soft mb-2 h-3 w-16 rounded" />
              <div className="bg-bg-soft h-4 w-24 rounded" />
            </div>
          ))}
        </div>
      </div>

      {/* Hero image */}
      <div className="bg-bg-soft mb-14 aspect-16/7 w-full rounded-2xl" />

      {/* Content */}
      <div className="flex flex-col gap-14">
        {[...Array(3)].map((_, i) => (
          <div key={i}>
            <div className="bg-bg-soft mb-4 h-6 w-28 rounded" />
            <div className="flex flex-col gap-2">
              <div className="bg-bg-soft h-4 w-full rounded" />
              <div className="bg-bg-soft h-4 w-5/6 rounded" />
              <div className="bg-bg-soft h-4 w-4/5 rounded" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WorkLoading;
