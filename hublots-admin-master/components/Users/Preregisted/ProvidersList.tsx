"use client";
import { useEffect, useState } from "react";
import { Card } from "flowbite-react";
import { FaUserCircle } from "react-icons/fa";
import Provider from "@/types/provider";

export function ProvidersList() {
  const [providers, setProviders] = useState<Provider[]>([]);

  useEffect(() => {
    async function fetchProviders() {
      const response = await fetch("/api/providers");
      const data = await response.json();
      setProviders(data.providers);
    }

    fetchProviders();
  }, []);

  return (
    <Card className="max-w-lg p-3 shadow-md overflow-hidden">
      {" "}
      {/* Increased width to accommodate more content */}
      <div className="mb-4  flex items-center justify-between">
        <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white">
          Recents <span className="text-primary dark:text-primary-500">Prestataires</span>
        </h5>
        <a
          href="/users/providers"
          className="text-sm font-medium text-cyan-600 hover:underline dark:text-cyan-500"
        >
          View all
        </a>
      </div>
      <div className="flow-root">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {providers.map((provider) => (
            <li key={provider.phone_number} className="py-4">
              <div className="flex items-center space-x-4">
                <div className="shrink-0">
                  <FaUserCircle
                    size={40}
                    className="text-gray-500 dark:text-gray-400"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-gray-900 dark:text-white">
                    {provider.first_name} {provider.last_name}
                  </p>
                  <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                    {provider.address}
                  </p>
                  <p className="truncate text-sm text-gray-500 dark:text-gray-400">
                    {provider.city}
                  </p>
                </div>
                <div className="flex flex-col items-end  font-semibold text-gray-900 dark:text-white">
                  <p className="text-xs text-end items-end text-gray-500 dark:text-gray-400 max-w-32 h-8 overflow-hidden  whitespace-normal">
                    {provider.service_name}
                  </p>
                  {provider.experience_years} years
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
