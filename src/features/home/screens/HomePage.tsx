import React from "react";
import { Layout } from "@/shared/components/Layout";
import { UserList } from "@/features/home/components/UserList";

export const HomePage: React.FC = () => {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <UserList />
      </div>
    </Layout>
  );
};
