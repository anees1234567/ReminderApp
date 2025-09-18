import axios from "axios";

export const getcalendarEvents = async () => {
  try {
    const response = await axios.get("http://localhost:3001/events/today",{withCredentials:true});
    const data = response.data;
    return data.events;
  } catch (error) {
    console.error("Error fetching calendar events:", error);
    return [];
  }
}

export const activateUser = async ({phoneNumber}:{phoneNumber: string}) => {
  try {
    const response = await axios.post(
      "http://localhost:3001/events/activate",{  phoneNumber },
      { withCredentials: true }
    );
    return response.data;
  } catch (error) {
    console.error("Error activating user:", error);
    throw error;
  }
}