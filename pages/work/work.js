"use client";
import BarWorkChart from "@/components/BarWorkChart";
import LineWorkChart from "@/components/LineWorkChart";

export default function WorkPage() {
  const mockData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    hours: [2, 4, 3, 6, 1, 5, 0],
  };

  return (
    <div>
      <BarWorkChart data={mockData} />
      <LineWorkChart data={mockData} />
    </div>
  );
}
