import React from "react";
import HomeCarousel from "@/components/HomeCarousel";
import MainNavbar from "@/components/MainNavbar";
import EmptyPageLayout from "@/components/EmptyPageLayout";
import ListEntry from "@/components/ListEntry";
import TaskManagerTable from "@/components/TaskManagerTable";

export default function Home() {
  // you can import your components here

  return (
    <div>
      <HomeCarousel />
      <TaskManagerTable />
    </div>
    
  );



}
