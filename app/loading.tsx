import RouteLoader from "./components/RouteLoader";

export default function Loading() {
  return (
    <>
      <RouteLoader />
      <div className="min-h-[60dvh]" aria-hidden="true" />
    </>
  );
}
