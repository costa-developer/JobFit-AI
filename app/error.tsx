// app/error.tsx
'use client';

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>Oops!</h1>
      <p>{error.message}</p>
      <pre className="w-full p-4 overflow-x-auto">
        <code>{error.stack}</code>
      </pre>
      <button onClick={reset} className="mt-4 p-2 bg-blue-500 text-white rounded">
        Try again
      </button>
    </main>
  );
}
