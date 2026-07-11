// components/ui/404-page-not-found.tsx
"use client";

import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export function NotFoundPage() {
  const router = useRouter();
  const [isDark, setIsDark] = useState(false);

  // Detectar el tema actual
  useEffect(() => {
    // Verificar si el tema es dark
    const checkTheme = () => {
      const isDarkMode = document.documentElement.classList.contains('dark');
      setIsDark(isDarkMode);
    };

    checkTheme();

    // Observar cambios en el tema
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex justify-center">
          <div className="w-full sm:w-10/12 md:w-8/12 text-center">
            <div
              className="h-[250px] sm:h-[350px] md:h-[400px] bg-center bg-no-repeat bg-contain"
              aria-hidden="true"
              style={{
                backgroundImage: `url(https://cdn.dribbble.com/users/285475/screenshots/2083086/dribbble_1.gif)`,
              }}
            >
              <h1 className="text-center text-6xl sm:text-7xl md:text-8xl pt-6 sm:pt-8 text-gray-900 dark:text-white transition-colors duration-300">
                404
              </h1>
            </div>

            <div className="mt-[-50px]">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-900 dark:text-white transition-colors duration-300">
                Look like you're lost
              </h3>
              <p className="mb-6 sm:mb-5 text-gray-700 dark:text-gray-300 transition-colors duration-300">
                The page you are looking for is not available!
              </p>

              <Button
                onClick={() => router.push("/")}
                className="my-5 bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Go to Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}