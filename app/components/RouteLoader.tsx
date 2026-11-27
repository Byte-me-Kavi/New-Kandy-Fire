/** Slim progress bar shown at the top of the viewport while a route segment loads. */
export default function RouteLoader() {
  return (
    <div
      className="fixed inset-x-0 top-0 z-[90] h-[2px] overflow-hidden bg-brand/10"
      role="status"
      aria-label="Loading page"
    >
      <div className="nkf-route-bar h-full w-full origin-left bg-brand" />
    </div>
  );
}
