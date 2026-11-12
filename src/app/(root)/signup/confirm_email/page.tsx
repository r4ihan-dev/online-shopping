import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import React from "react";

function confirmEmail() {
  return (
    <div className="w-full h-screen flex justify-center items-center">
      <Card className="w-6/12">
        <CardHeader>
          <CardTitle>Confirm your email.</CardTitle>
          <CardDescription>
            we have sent you a confirmation email to verify your email add
            address please chack your inbox.{" "}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/">Go home</Link>
        </CardContent>
      </Card>
    </div>
  );
}

export default confirmEmail;
