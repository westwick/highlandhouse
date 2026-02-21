export interface LocationDay {
  day: string;
  dayShort: string;
  location: string;
  address: string;
  hours: string;
  isOff?: boolean;
}

export const weeklySchedule: LocationDay[] = [
  {
    day: "Monday",
    dayShort: "Mon",
    location: "Greenfield Business Park",
    address: "450 Greenfield Ave, Suite Lot B",
    hours: "7:00 AM – 1:00 PM",
  },
  {
    day: "Tuesday",
    dayShort: "Tue",
    location: "Riverside Farmers Market",
    address: "200 River Walk Blvd",
    hours: "7:30 AM – 12:00 PM",
  },
  {
    day: "Wednesday",
    dayShort: "Wed",
    location: "Oak Street Commons",
    address: "125 Oak Street",
    hours: "7:00 AM – 2:00 PM",
  },
  {
    day: "Thursday",
    dayShort: "Thu",
    location: "Millbrook Tech Campus",
    address: "800 Innovation Dr, Lot C",
    hours: "7:00 AM – 1:00 PM",
  },
  {
    day: "Friday",
    dayShort: "Fri",
    location: "Downtown Square",
    address: "Corner of Main St & 3rd Ave",
    hours: "6:30 AM – 2:00 PM",
  },
  {
    day: "Saturday",
    dayShort: "Sat",
    location: "Lakeside Park Market",
    address: "55 Lakeview Dr",
    hours: "8:00 AM – 3:00 PM",
  },
  {
    day: "Sunday",
    dayShort: "Sun",
    location: "Resting in the Glen",
    address: "The herd needs a day off!",
    hours: "Closed",
    isOff: true,
  },
];
