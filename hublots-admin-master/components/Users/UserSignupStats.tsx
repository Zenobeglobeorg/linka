"use client";
import React, { useEffect, useState } from 'react';
import ApexCharts from 'react-apexcharts';

const StatsCard = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/userstats');
        const result = await response.json();

        if (response.ok) {
          setData(result.counts);
        } else {
          setError(result.error);
        }
      } catch (error) {
        setError('Failed to fetch data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const options = {
    chart: {
      type: 'bar' as const, // Spécifiez ici le type de graphique exact
    },
    xaxis: {
      categories: [], // Vos catégories ici
    },
    plotOptions: {
      bar: {
        horizontal: false,
      },
    },
    dataLabels: {
      enabled: false,
    },
  };


  const series = [
    {
      name: 'Users',
      data: data.map(item => item.count),
    },
  ];

//   if (loading) return <div>Loading...</div>;
//   if (error) return <div>{error}</div>;

  return (
    <div className="border-2 border-dashed border-gray-300 rounded-lg dark:border-gray-600 p-4">
      <h2 className="text-xl font-semibold mb-4">Provider Signups Last 5 Weeks</h2>
      <ApexCharts options={options} series={series} type="bar" height={160} className="" />
    </div>
  );
};

export default StatsCard;
