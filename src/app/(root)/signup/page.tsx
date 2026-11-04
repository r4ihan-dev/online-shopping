import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import React from "react";

function signUP() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle></CardTitle>
          <CardDescription></CardDescription>
        </CardHeader>
        <CardContent>
          <Input type="username" />
          <Input type="email" />
          <Input type="password" />
        </CardContent>
      </Card>
    </div>
  );
}

export default signUP;
