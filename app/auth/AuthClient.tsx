// app/auth/AuthClient.tsx
'use client';

import { useState, useEffect } from "react";
import { usePuterStore } from "@/lib/puter";
import { useSearchParams, useRouter } from "next/navigation";


const motivationalQuotes = [
  "“Opportunities don't happen. You create them.” — Chris Grosser",
  "“The best way to predict the future is to create it.” — Abraham Lincoln",
  "“Believe you can and you're halfway there.” — Theodore Roosevelt",
  "“If opportunity doesn't knock, build a door.” — Milton Berle",
  "“It always seems impossible until it's done.” — Nelson Mandela",
];

export default function AuthClient() {
  const { isLoading, auth } = usePuterStore();
  const searchParams = useSearchParams();
  const router = useRouter();

  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);

  const next = searchParams.get('next') || '/';

  useEffect(() => {
    if (auth.isAuthenticated) {
      router.push(next);
    }
  }, [auth.isAuthenticated, next, router]);


  useEffect(() => {
    const timer = setInterval(() => {

      setCurrentQuoteIndex((prevIndex) => (prevIndex + 1) % motivationalQuotes.length);
    }, 5000); 
    return () => clearInterval(timer);
  }, []); 

  return (
    <main className="bg-[url('/images/bg.jpg')] bg-cover bg-center min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="shadow-xl w-full max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl">
        <div 
          key={currentQuoteIndex} 
          className="mb-4 sm:mb-6 p-4 sm:p-6 bg-white/40 backdrop-blur-md rounded-xl text-center shadow-lg transition-opacity duration-1000 ease-in-out"
        >
          <p className="text-sm sm:text-base md:text-lg font-medium text-gray-600 drop-shadow-md">
            {motivationalQuotes[currentQuoteIndex]}
          </p>
        </div>


        <section className="flex flex-col gap-8 bg-white rounded-2xl p-6 sm:p-8 md:p-10 text-center">
          <div className="flex flex-col items-center gap-2">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              👋 Hey there, Job Explorer!
            </h1>
            <h2 className="text-sm sm:text-base md:text-lg text-gray-600">
              Ready to take your next career leap? Let’s get you signed in and rolling!
            </h2>
          </div>

          <div className="w-full">
            {isLoading ? (
              <button className="w-full bg-[#B5B4D9] text-white font-semibold py-2 sm:py-3 px-4 rounded-lg animate-pulse">
                <p className="text-sm sm:text-base md:text-lg">
                  🚀 Warming up the job engines...
                </p>
              </button>
            ) : (
              <>
                {auth.isAuthenticated ? (
                  <button
                    className="w-full bg-[#B5B4D9] hover:bg-blue-600 text-white font-semibold py-2 sm:py-3 px-4 rounded-lg transition-all duration-200"
                    onClick={auth.signOut}
                  >
                    <p className="text-sm sm:text-base md:text-lg">
                      👋 Log Out (see you soon!)
                    </p>
                  </button>
                ) : (
                  <button
                    className="w-full bg-[#B5B4D9] hover:bg-blue-600 text-white font-semibold py-2 sm:py-3 px-4 rounded-lg transition-all duration-200"
                    onClick={auth.signIn}
                  >
                    <p className="text-sm sm:text-base md:text-lg">
                      💼 Log In & Let’s Go!
                    </p>
                  </button>
                )}
              </>
            )}
          </div>

          <footer className="text-xs sm:text-sm md:text-base text-gray-500 mt-4">
            <p>✨ Powered by JobFit AI Resume — Your job journey just got smarter!</p>
          </footer>
        </section>
      </div>
    </main>
  );
}