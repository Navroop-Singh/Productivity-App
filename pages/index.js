import React from "react";
import HomeCarousel from "@/components/HomeCarousel";
import MainNavbar from "@/components/MainNavbar";
import EmptyPageLayout from "@/components/EmptyPageLayout";
import ListEntry from "@/components/ListEntry";
import TaskManagerTable from "@/components/TaskManagerTable";
import BasicPopup from "@/components/BasicPopup";
import Filter_popup from "@/components/Filter_popup";
import SortPopup from "@/components/SortPopup"

export default function Home() {
  // you can import your components here

  return (
    <div>
      <HomeCarousel />
      <Filter_popup />
      <SortPopup />
    </div>
    
  );



}
