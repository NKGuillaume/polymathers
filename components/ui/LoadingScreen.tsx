const Shape = ({ className }: { className: string }) => <span aria-hidden="true" className={`block rounded-ui bg-surface-2 ${className}`} />;

const Announced = ({ className, children }: { className: string; children: React.ReactNode }) => (
  <div role="status" className={`animate-loading ${className}`}>
    <span className="sr-only">Loading</span>
    {children}
  </div>
);

const Row = () => (
  <div className="flex items-center gap-4 py-2">
    <Shape className="aspect-[4/3] w-24 shrink-0" />
    <div className="grid flex-1 gap-2">
      <Shape className="h-6 w-3/5" />
      <Shape className="h-5 w-2/5" />
    </div>
  </div>
);

export const LoadingPage = () => (
  <Announced className="max-w-[960px] px-4 py-8 md:px-12 md:py-12">
    <Shape className="h-9 w-48 md:h-13" />
    <Shape className="mt-3 h-5 w-64 max-w-full" />
    <Shape className="mt-6 h-44 w-full rounded-[20px] md:h-64" />
    <div className="mt-8 grid gap-1">
      <Row />
      <Row />
      <Row />
    </div>
  </Announced>
);

export const LoadingLesson = () => (
  <Announced className="mx-auto flex min-h-dvh w-full max-w-[1040px] flex-col px-4 md:min-h-[min(100dvh,820px)] md:px-6">
    <Shape className="mt-4 h-6 w-2/5 md:mt-6" />
    <Shape className="mt-6 h-2.5 w-full rounded-full" />
    <div className="my-auto grid max-w-[720px] gap-3 py-8">
      <Shape className="mb-3 h-10 w-4/5 md:h-13" />
      <Shape className="h-6 w-full" />
      <Shape className="h-6 w-11/12" />
      <Shape className="h-6 w-3/5" />
    </div>
    <Shape className="mb-3 h-12 w-full self-end sm:w-40" />
  </Announced>
);

export const LoadingGraph = () => (
  <Announced className="flex flex-col px-4 py-6 md:px-8 lg:h-dvh lg:min-h-[640px]">
    <Shape className="h-9 w-56" />
    <div className="mt-4 grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
      <Shape className="h-[52dvh] min-h-80 rounded-[20px] lg:h-auto" />
      <div className="grid content-start gap-3">
        <Shape className="h-12 w-full" />
        <Shape className="h-12 w-full" />
        <Shape className="h-12 w-full" />
        <Shape className="h-12 w-full" />
      </div>
    </div>
  </Announced>
);
