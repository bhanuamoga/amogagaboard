import React from "react";
import { Data } from "./types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface TotalActiveUsersProps {
  data: Data;
}

const TotalActiveUsers: React.FC<TotalActiveUsersProps> = ({ data }) => {
  const totalActiveUsers =
    data?.rows?.[0]?.metricValues?.[0]?.value
      ? parseInt(data.rows[0].metricValues[0].value, 10)
      : 0;

  return (
    <Card>
      <CardHeader className="items-center pb-0">
        <CardTitle>Total Active Users</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <p className="text-5xl">{totalActiveUsers}</p>
      </CardContent>
    </Card>
  );
};

export default TotalActiveUsers;
