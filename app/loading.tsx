const Loading = () => {
  return (
    <div className="flex animate-pulse flex-col gap-16 pt-18.25 md:pt-26.5 lg:pt-31.5">
      {/* Hero skeleton */}
      <div className="flex flex-1 flex-col items-start gap-10 md:flex-row xl:gap-20">
        {/* Left — text skeleton */}
        <div className="flex flex-1 flex-col gap-3 md:gap-6">
          {/* H1 lines */}
          <div className="flex flex-col gap-3">
            <div className="bg-bg-soft h-10 w-full rounded-lg sm:h-12 xl:h-20" />
            <div className="bg-bg-soft h-10 w-full rounded-lg sm:h-12 xl:h-20" />
            <div className="bg-bg-soft h-10 w-4/5 rounded-lg sm:h-12 xl:h-20" />
          </div>

          {/* Paragraph */}
          <div className="mt-2 flex flex-col gap-2">
            <div className="bg-bg-soft h-5 w-full rounded sm:h-6" />
            <div className="bg-bg-soft h-5 w-3/4 rounded sm:h-6" />
          </div>

          {/* Buttons */}
          <div className="mt-4 flex flex-wrap items-center gap-6">
            <div className="bg-bg-soft h-13 w-[calc(50%-12px)] rounded-lg sm:w-32" />
            <div className="bg-bg-soft h-13 w-[calc(50%-12px)] rounded-lg sm:w-32" />
            <div className="bg-bg-soft h-13 w-36 rounded-lg" />
          </div>
        </div>

        {/* Right — photo skeleton */}
        <div className="mx-auto w-64 shrink-0 self-center overflow-hidden rounded-2xl sm:mx-0 sm:w-87.25 sm:rounded-none md:self-start">
          <div className="bg-bg-soft h-85 w-full sm:h-116.25" />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="flex justify-center pb-10">
        <div className="bg-bg-soft h-6 w-6 rounded-full" />
      </div>
    </div>
  );
};

export default Loading;
