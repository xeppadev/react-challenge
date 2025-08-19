import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/components/ui/avatar";
import { Card } from "@/shared/components/ui/card";
import type { User } from "@/shared/types/user";

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

// Mapeo de colores basado en la primera letra del nombre
const getColorScheme = (name: string) => {
  const colorSchemes = [
    {
      textColor: "text-fuchsia-800 dark:text-fuchsia-500",
      bgColor: "bg-fuchsia-100 dark:bg-fuchsia-500/20",
    },
    {
      textColor: "text-blue-800 dark:text-blue-500",
      bgColor: "bg-blue-100 dark:bg-blue-500/20",
    },
    {
      textColor: "text-pink-800 dark:text-pink-500",
      bgColor: "bg-pink-100 dark:bg-pink-500/20",
    },
    {
      textColor: "text-emerald-800 dark:text-emerald-500",
      bgColor: "bg-emerald-100 dark:bg-emerald-500/20",
    },
    {
      textColor: "text-orange-800 dark:text-orange-500",
      bgColor: "bg-orange-100 dark:bg-orange-500/20",
    },
    {
      textColor: "text-indigo-800 dark:text-indigo-500",
      bgColor: "bg-indigo-100 dark:bg-indigo-500/20",
    },
    {
      textColor: "text-yellow-800 dark:text-yellow-500",
      bgColor: "bg-yellow-100 dark:bg-yellow-500/20",
    },
  ];

  // Obtener un índice basado en el código ASCII de la primera letra
  const index = name.charCodeAt(0) % colorSchemes.length;
  return colorSchemes[index];
};

interface UserCardProps {
  user: User;
}

export const UserCard: React.FC<UserCardProps> = ({ user }) => {
  const { name, email, location, phone } = user;
  const fullName = `${name.first} ${name.last}`;
  const initials = `${name.first[0]}${name.last[0]}`;
  const colorScheme = getColorScheme(name.first);

 return (
    <Card className="p-4">
      <div className="flex items-center space-x-4">
        <Avatar
          className={classNames(
            colorScheme.textColor,
            colorScheme.bgColor,
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-default font-medium"
          )}
        >
          <AvatarImage src={user.picture.thumbnail} alt={fullName} />
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="truncate">
          <p className="truncate text-default font-medium text-content-strong dark:text-dark-content-strong">
            {fullName}
          </p>
          <p className="truncate text-muted-foreground text-sm dark:text-dark-muted-foreground">
            {email}
          </p>
        </div>
      </div>
      <div className="mt-6 grid grid-cols-2 divide-x divide-border border-t border-border dark:divide-dark-border dark:border-dark-border">
        <div className="truncate px-3 py-2">
          <p className="truncate text-muted-foreground text-sm dark:text-dark-muted-foreground">
            Location
          </p>
          <p className="truncate">
            {location.city}
          </p>
        </div>
        <div className="truncate px-3 py-2">
          <p className="truncate text-muted-foreground text-sm dark:text-dark-muted-foreground">
            Phone
          </p>
          <p className="truncate">
            {phone}
          </p>
        </div>
      </div>

    </Card>
  );
};
