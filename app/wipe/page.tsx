'use client';

import { useEffect, useState } from "react";
import { usePuterStore } from "@/lib/puter";
import { useRouter } from "next/navigation";

export default function WipePage() {
  const { auth, isLoading, error, fs, kv } = usePuterStore();
  const router = useRouter();
  const [files, setFiles] = useState<FSItem[]>([]);

  const loadFiles = async () => {
    const files = (await fs.readDir("./")) as FSItem[];
    setFiles(files);
  };

  useEffect(() => {
    loadFiles();
  }, []);

  useEffect(() => {
    if (!isLoading && !auth.isAuthenticated) {
      router.push("/auth?next=/wipe");
    }
  }, [isLoading, auth.isAuthenticated, router]);

  const handleDelete = async () => {
    for (const file of files) {
      await fs.delete(file.path);
    }
    await kv.flush();
    loadFiles();
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error {error}</div>;

  return (
    <div className="p-4">
      <div>Authenticated as: {auth.user?.username}</div>
      <div className="mt-4">Existing files:</div>
      <div className="flex flex-col gap-4 mt-2">
        {files.map((file) => (
          <div key={file.id} className="flex flex-row gap-4">
            <p>{file.name}</p>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded-md cursor-pointer"
          onClick={handleDelete}
        >
          Wipe App Data
        </button>
      </div>
    </div>
  );
}
