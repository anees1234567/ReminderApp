"use client"

import { Button } from "@/components/ui/button"
import { CalendarDays, Bell } from "lucide-react"

export default function HomePage() {
  const handleGoogleSignIn = () => {
    window.location.href = "http://localhost:3001/auth/login";
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-white to-gray-100">

     <div className=" text-center max-w-2xl px-6">
  <div className="flex justify-center mb-4">
    <CalendarDays className="h-14 w-14 text-blue-600" />
  </div>
  <h1 className="text-4xl font-bold mb-3">Google Calendar Reminder App</h1>
  <p className="text-gray-600 text-lg mb-6">
    Stay on top of your schedule. Get instant reminders for your Google Calendar events via web and phone notifications.
  </p>
  <div className="flex justify-center">
    <Button 
      size="lg"
      className="rounded-2xl px-6 py-5 text-lg flex items-center gap-2 shadow-lg cursor-pointer"
      onClick={handleGoogleSignIn}
    >
      <img src="https://cdn-teams-slug.flaticon.com/google.jpg" alt="Google" className="h-5 w-5" />
      Sign in with Google
    </Button>
  </div>
</div>

      {/* Features */}
      <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl px-6">
        <div className="p-6 bg-white rounded-2xl shadow-md flex flex-col items-center">
          <Bell className="h-10 w-10 text-blue-500 mb-3" />
          <h3 className="font-semibold text-lg">Smart Reminders</h3>
          <p className="text-gray-500 text-center mt-2">
            Get notified before your events start via custom reminders.
          </p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-md flex flex-col items-center">
          <CalendarDays className="h-10 w-10 text-green-500 mb-3" />
          <h3 className="font-semibold text-lg">Sync with Google</h3>
          <p className="text-gray-500 text-center mt-2">
            Automatically sync events from your Google Calendar.
          </p>
        </div>
      </div>
    </main>
  )
}
