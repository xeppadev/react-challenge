import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import clsx from "clsx";
import { generatePagination } from "@/shared/utils/pagination";
import { useSearchParams } from "@/shared/hooks";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
}

export const Pagination: React.FC<PaginationProps> = ({
  totalPages,
  currentPage,
}) => {
  const { createSearchParams, replace, searchParams } = useSearchParams();
  const allPages = generatePagination(currentPage, totalPages);

  const createPageURL = (page: number) => {
    const params = createSearchParams();
    params.set("page", page.toString());

    // Mantener el parámetro de búsqueda si existe
    const query = searchParams.get("query");
    if (query) {
      params.set("query", query);
    }

    return `?${params.toString()}`;
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    replace(createPageURL(page));
  };

  return (
    <div className="inline-flex w-full justify-center pt-5">
      <PaginationArrow
        direction="left"
        onClick={() => handlePageChange(currentPage - 1)}
        isDisabled={currentPage <= 1}
      />

      <div className="flex -space-x-px">
        {allPages.map((page, index) => {
          let position: "first" | "last" | "single" | "middle" | undefined;

          if (index === 0) position = "first";
          if (index === allPages.length - 1) position = "last";
          if (allPages.length === 1) position = "single";
          if (page === "...") position = "middle";

          return (
            <PaginationNumber
              key={index}
              page={page}
              position={position}
              isActive={currentPage === page}
              onClick={() => typeof page === "number" && handlePageChange(page)}
            />
          );
        })}
      </div>

      <PaginationArrow
        direction="right"
        onClick={() => handlePageChange(currentPage + 1)}
        isDisabled={currentPage >= totalPages}
      />
    </div>
  );
};

interface PaginationNumberProps {
  page: number | string;
  position?: "first" | "last" | "middle" | "single";
  isActive: boolean;
  onClick: () => void;
}

const PaginationNumber: React.FC<PaginationNumberProps> = ({
  page,
  position,
  isActive,
  onClick,
}) => {
  const className = clsx(
    "flex h-10 w-10 items-center justify-center text-sm border",
    {
      "rounded-l-md": position === "first" || position === "single",
      "rounded-r-md": position === "last" || position === "single",
      "z-10 bg-blue-600 border-blue-600 text-white": isActive,
      "hover:bg-gray-100 cursor-pointer border-border dark:border-dark-border": !isActive && position !== "middle",
      "text-gray-300 border-border dark:border-dark-border": position === "middle",
    }
  );

  return isActive || position === "middle" ? (
    <div className={className}>{page}</div>
  ) : (
    <div className={className} onClick={onClick}>
      {page}
    </div>
  );
};

interface PaginationArrowProps {
  direction: "left" | "right";
  isDisabled?: boolean;
  onClick: () => void;
}

const PaginationArrow: React.FC<PaginationArrowProps> = ({
  direction,
  isDisabled,
  onClick,
}) => {
  const className = clsx(
    "flex h-10 w-10 items-center justify-center rounded-md border",
    {
      "pointer-events-none text-gray-300": isDisabled,
      "hover:bg-gray-100 cursor-pointer": !isDisabled,
      "mr-2 md:mr-4": direction === "left",
      "ml-2 md:ml-4": direction === "right",
    }
  );

  const icon =
    direction === "left" ? (
      <ArrowLeft className="w-4" />
    ) : (
      <ArrowRight className="w-4" />
    );

  return isDisabled ? (
    <div className={className}>{icon}</div>
  ) : (
    <div className={className} onClick={onClick}>
      {icon}
    </div>
  );
};
