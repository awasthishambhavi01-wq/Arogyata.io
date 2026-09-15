export default function Loader({ fullScreen = false }) {
  const spinner = (
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-200 border-t-primary-500" />
  );

  if (fullScreen) {
    return (
      <div className="flex min-h-screen w-full items-center justify-center bg-canvas">
        {spinner}
      </div>
    );
  }

  return <div className="flex w-full items-center justify-center py-10">{spinner}</div>;
}
