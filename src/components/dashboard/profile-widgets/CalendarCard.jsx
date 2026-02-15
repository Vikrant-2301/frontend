"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const CalendarCard = () => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysOfWeek = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
  const currentMonth = currentDate.getMonth();
  const currentYear = currentDate.getFullYear();
  const today = new Date();

  const changeMonth = (offset) => {
    setCurrentDate(new Date(currentYear, currentMonth + offset, 1));
  };

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <span className="font-bold text-gray-900">
          {currentDate.toLocaleString("default", { month: "long" })}{" "}
          <span className="text-gray-400 font-normal">{currentYear}</span>
        </span>
        <div className="flex gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => changeMonth(-1)}
          >
            <ChevronLeft size={16} className="text-gray-500" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => changeMonth(1)}
          >
            <ChevronRight size={16} className="text-gray-500" />
          </Button>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 p-4 flex flex-col justify-center">
        <div className="grid grid-cols-7 mb-4">
          {daysOfWeek.map((day) => (
            <div
              key={day}
              className="text-center text-[10px] font-bold text-gray-400 uppercase tracking-wider"
            >
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-y-2">
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} />
          ))}
          {Array.from({ length: daysInMonth }).map((_, day) => {
            const date = day + 1;
            const isToday =
              date === today.getDate() &&
              currentMonth === today.getMonth() &&
              currentYear === today.getFullYear();

            return (
              <div key={date} className="flex justify-center">
                <div
                  className={`
                                h-8 w-8 flex items-center justify-center rounded-full text-sm transition-colors
                                ${
                                  isToday
                                    ? "bg-gray-900 text-white font-semibold"
                                    : "text-gray-600 hover:bg-gray-100 cursor-pointer"
                                }
                            `}
                >
                  {date}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CalendarCard;
