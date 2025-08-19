import React from "react";
import { Card } from "@/shared/components/ui/card";

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
      {Array(9)
        .fill(0)
        .map((_, index) => (
          <Card key={index} className="p-4 animate-pulse">
            <div className="flex items-center space-x-4">
              <div className="h-12 w-12 rounded-full bg-gray-200"></div>
              <div className="space-y-2">
                <div className="h-4 w-24 bg-gray-200 rounded"></div>
                <div className="h-3 w-32 bg-gray-200 rounded"></div>
              </div>
            </div>
            <div className="mt-6 border-t border-border dark:border-dark-border pt-4 grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="h-3 w-12 bg-gray-200 rounded"></div>
                <div className="h-4 w-16 bg-gray-200 rounded"></div>
              </div>
              <div className="space-y-2">
                <div className="h-3 w-12 bg-gray-200 rounded"></div>
                <div className="h-4 w-16 bg-gray-200 rounded"></div>
              </div>
            </div>
          </Card>
        ))}
    </div>
  );
};
