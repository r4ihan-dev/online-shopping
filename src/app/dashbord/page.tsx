import React from "react";
import DashbordSidebar from "./dashbord_sidebar";
import DashbordHeader from "./dashbord_header";

import { supabaseInfo } from "@/db/db.config";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/server";

async function page() {
  const supabass = await createClient();

  // this part i dont Know
  const { data, error } = await supabaseInfo.auth.getClaims();

  if (error || !data?.claims.sub) {
    redirect("/signup");
  }
  const user = await supabaseInfo.auth.getUser();
  console.log(user);
  return (
    <div className="w-full flex">
      <DashbordSidebar userInfo={user} />
      <div className="flex-1">
        <DashbordHeader />
      </div>
    </div>
  );
}

export default page;
