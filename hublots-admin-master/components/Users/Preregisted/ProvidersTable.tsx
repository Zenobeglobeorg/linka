"use client";
import React, { useEffect, useState } from "react";
import { FaSearch, FaEdit, FaCheck, FaTimes, FaCircle } from "react-icons/fa";
import { Popover } from "flowbite-react";
import Provider from "@/types/provider";
import ModalTrigger from "../../common/ModalTrigger";

const ProvidersTable: React.FC = () => {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchProviders = async () => {
      const res = await fetch(`/api/providers?page=${page}&search=${search}`);
      const data = await res.json();
      setProviders(data.providers);
      setTotalPages(data.totalPages);
    };

    fetchProviders();
  }, [page, search]);

  const handlePrevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
    setPage(1); // Reset to the first page when a new search is made
  };  

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg p-2">
      <div className="flex items-center justify-between flex-column md:flex-row flex-wrap space-y-4 md:space-y-0 py-4 bg-white dark:bg-gray-900">
        <label htmlFor="table-search" className="sr-only">
          Search
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
            <FaSearch className="w-4 h-4 text-gray-500 dark:text-gray-400" />
          </div>
          <input
            type="text"
            id="table-search-users"
            value={search}
            onChange={handleSearchChange}
            className="block pt-2 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg w-80 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
            placeholder="Search for providers"
          />
        </div>
        <ModalTrigger />
      </div>
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th scope="col" className="px-6 py-3">
              Name & Email
            </th>
            <th scope="col" className="px-6 py-3">
              Telephone
            </th>
            <th scope="col" className="px-6 py-3">
              Service
            </th>
            <th scope="col" className="px-6 py-3">
              City
            </th>
            <th scope="col" className="px-6 py-3">
              Action
            </th>
          </tr>
        </thead>
        <tbody>
          {providers.map((provider) => (
            <tr
              key={provider.phone_number}
              className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
            >
              <td className="px-6 py-4 text-gray-900 dark:text-white">
                {provider.first_name}{" "}
                <span className="text-primary dark:text-primary-500">
                  {provider.last_name}
                </span>
                <br />
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {provider.address}
                </span>
              </td>
              <td className="px-6 py-4">{provider.phone_number}</td>
              <td className="px-6 py-4">
                {/* {provider.service_name.length > 12
                  ? `${provider.service_name.substring(0, 12)}...`
                  : provider.service_name} */}
                <Popover
                  content={
                    <>
                      <div className="flex flex-col gap-2 max-w-sm">
                        <span className="text-sm p-2 rounded-none text-primary dark:text-gray-400 max-w-sm">
                          {provider.service_name}
                        </span>
                        <span className="text-sm p-2 rounded-none text-gray-500 dark:text-gray-400 max-w-sm">
                          {provider.description}
                        </span>
                      </div>
                    </>
                  }
                  trigger="hover"
                >
                  <span className="text-sm text-gray-500 dark:text-gray-400 max-w-md">
                    {provider.service_name.length > 12
                      ? `${provider.service_name.substring(0, 12)}...`
                      : provider.service_name}
                  </span>
                </Popover>
              </td>
              <td className="px-6 py-4">{provider.city}</td>
              <td className="px-6 py-4">
                <a
                  href="#"
                  type="button"
                  data-modal-target="editUserModal"
                  data-modal-show="editUserModal"
                  className="font-medium text-blue-600 dark:text-blue-500 hover:underline"
                >
                  <FaEdit />
                  Edit user
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex items-center justify-between py-4 bg-white dark:bg-gray-900">
        <button
          onClick={handlePrevPage}
          disabled={page === 1}
          className={`px-4 py-2 text-sm text-gray-500 bg-gray-100 rounded-md dark:bg-gray-800 dark:text-gray-400 ${
            page !== 1 ? "bg-primary text-white" : ""
          }`}
        >
          Previous
        </button>
        <span className="text-md font-semibold text-gray-500 dark:text-gray-400">
          Page <span className="text-primary">{page}</span> of {totalPages}
        </span>
        <button
          onClick={handleNextPage}
          disabled={page === totalPages}
          className={`px-4 py-2 text-sm text-gray-500 bg-gray-100 rounded-md dark:bg-gray-800 dark:text-gray-400 ${
            page !== totalPages ? "bg-primary text-white" : ""
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default ProvidersTable;
