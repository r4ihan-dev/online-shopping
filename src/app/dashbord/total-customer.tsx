import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import React from "react";

function TotalCustomer() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Custommers</CardTitle>
        <CardDescription>مشتریان موجود در همه کالا</CardDescription>
      </CardHeader>
      <CardContent></CardContent>
    </Card>
  );
}

export default TotalCustomer;
