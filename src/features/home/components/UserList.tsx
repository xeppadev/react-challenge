import React from "react";
import { UserCard } from "@/features/home/components/UserCard";
import { Pagination } from "@/features/home/components/Pagination";
import { LoadingSkeleton } from "@/features/home/components/LoadingSkeleton";
import { SearchBar } from "@/features/home/components/SearchBar";
import { Separator } from "@/shared/components/ui/separator";
import { useSearchParams } from "@/shared/hooks";
import { useUsers } from "@/features/home/hooks";

export const UserList: React.FC = () => {
  const { searchParams } = useSearchParams();
  const query = searchParams.get("query") || "";
  const currentPage = Number(searchParams.get("page") || "1");

  // Usamos el hook personalizado que utiliza React Query
  const { users, isLoading, error, totalPages } = useUsers({
    page: currentPage,
    query
  });

  if (isLoading) {
    return (
      <div className="container mx-auto p-4">
        <div className="flex items-center space-x-2 mb-4">
          <h3 className="text-default font-medium text-content-strong dark:text-dark-content-strong">
            Users
          </h3>
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-background-subtle text-label font-medium text-content-strong dark:bg-dark-background-subtle dark:text-dark-content-strong">
            ...
          </span>
        </div>
        <Separator className="my-4" />
        <div className="mb-4">
          <SearchBar
            placeholder="Search by seed..."
          />
        </div>
        <LoadingSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <div className="bg-red-50 p-4 rounded-md">
          <p className="text-red-700">Error: {error}</p>
          <button
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div className="flex items-center space-x-2">
        <h3 className="text-tremor-default font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
          Users
        </h3>
        <span className="inline-flex size-6 items-center justify-center rounded-tremor-full bg-tremor-background-subtle text-tremor-label font-medium text-tremor-content-strong dark:bg-dark-tremor-background-subtle dark:text-dark-tremor-content-strong">
          {users.length}
        </span>
      </div>
      <Separator className="my-4" />
      <div className="mb-4">
        <SearchBar
          placeholder="Search by seed..."
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((user, index) => (
          <UserCard key={index} user={user} />
        ))}
      </div>
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
      />
    </div>
  );
};
