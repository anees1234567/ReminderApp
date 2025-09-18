
"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input"; 
import { useMutation, useQuery } from "@tanstack/react-query";
import { activateUser, getcalendarEvents } from "./services";

interface Event {
  id: string;
  summary: string;
  start: { dateTime?: string; date?: string };
  end: { dateTime?: string; date?: string };
}

interface ApiResponse {
  message: string;
  user?: { email: string; phoneNumber: string; isActivated: boolean };
  error?: string;
}

export default function Dashboard() {
  const [events, setEvents] = useState<Event[]>([]);
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [userEmail] = useState<string>("user@example.com"); // Replace with actual user email (e.g., from auth context)


  const { data=[], error, isLoading } = useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: getcalendarEvents,
  });


  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(e.target.value);
  };
  const {mutate}=useMutation({mutationFn:activateUser})

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!phoneNumber || phoneNumber.trim() === "") {
    alert("📞 Please enter a phone number");
    return;
  }
  const phoneRegex = /^\+?[1-9]\d{1,14}$/;
  if (!phoneRegex.test(phoneNumber)) {
    alert("⚠️ Invalid phone number format. Example: +919876543210");
    return;
  }

  mutate({ phoneNumber });
};

  return (
    <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center space-y-8">
      <h1 className="text-4xl font-bold text-center text-gray-800">Dashboard</h1>

      <form onSubmit={handleSubmit} className="flex gap-4 items-center">
        <Input
          type="text"
          value={phoneNumber}
          onChange={handlePhoneNumberChange}
          className="bg-white border border-gray-300 rounded px-4 py-2 w-64 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
          placeholder="Enter phone number (e.g., +1234567890)"
          disabled={isSubmitting}
        />
        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white font-bold hover:scale-105 transform transition-all shadow-md"
        >
          {isSubmitting ? "Activating..." : "Activate notification"}
        </Button>
      </form>

      {isLoading && <p>Loading events...</p>}
      {error && <p className="text-red-500">Failed to load events: {error.message}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        {events.map((event) => (
          <Card
            key={event.id}
            className="bg-white border border-gray-200 hover:shadow-lg transform transition-all"
          >
            <CardHeader>
              <CardTitle className="text-gray-800 font-semibold text-lg">
                {event.summary || "No title"}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-gray-600">
              <p>
                <span className="font-medium text-gray-700">Start:</span>{" "}
                {event.start.dateTime
                  ? new Date(event.start.dateTime).toLocaleString()
                  : event.start.date || "N/A"}
              </p>
              <p>
                <span className="font-medium text-gray-700">End:</span>{" "}
                {event.end.dateTime
                  ? new Date(event.end.dateTime).toLocaleString()
                  : event.end.date || "N/A"}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}