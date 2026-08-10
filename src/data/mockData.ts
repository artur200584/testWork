import type { Country, Department, Status, User } from "@/type";

export const countries: Country[] = [
  { name: "Ukraine", value: "UA" },
  { name: "United States", value: "US" },
  { name: "Canada", value: "CA" },
  { name: "Germany", value: "DE" },
  { name: "France", value: "FR" },
  { name: "Australia", value: "AU" },
  { name: "Japan", value: "JP" },
  { name: "United Kingdom", value: "GB" },
  { name: "China", value: "CN" },
  { name: "India", value: "IN" },
];

export const departments: Department[] = [
  { name: "Human Resources", value: "HR" },
  { name: "Finance", value: "FIN" },
  { name: "Information Technology", value: "IT" },
  { name: "Marketing", value: "MKT" },
  { name: "Sales", value: "SAL" },
  { name: "Customer Support", value: "CS" },
  { name: "Research and Development", value: "R&D" },
  { name: "Operations", value: "OPS" },
  { name: "Legal", value: "LEG" },
  { name: "Product Management", value: "PM" },
];

export const statuses: Status[] = [
  { name: "All statuses", value: "ALL" },
  { name: "Active", value: "ACTIVE" },
  { name: "Disabled", value: "DISABLED" },
];

export const initialUsers: User[] = [
  {
    id: "1",
    name: "John Doe",
    status: statuses[1],
    department: departments[2],
    country: countries[1],
  },
  {
    id: "2",
    name: "Jane Smith",
    status: statuses[2],
    department: departments[1],
    country: countries[2],
  },
  {
    id: "3",
    name: "Alice Johnson",
    status: statuses[1],
    department: departments[3],
    country: countries[7],
  },
  {
    id: "4",
    name: "Bob Brown",
    status: statuses[0],
    department: departments[4],
    country: countries[5],
  },
  {
    id: "5",
    name: "Charlie Davis",
    status: statuses[1],
    department: departments[5],
    country: countries[3],
  },
  {
    id: "6",
    name: "Eve Wilson",
    status: statuses[2],
    department: departments[0],
    country: countries[4],
  },
  {
    id: "7",
    name: "Frank Moore",
    status: statuses[1],
    department: departments[7],
    country: countries[9],
  },
  {
    id: "8",
    name: "Grace Lee",
    status: statuses[0],
    department: departments[8],
    country: countries[8],
  },
  {
    id: "9",
    name: "Henry White",
    status: statuses[1],
    department: departments[9],
    country: countries[6],
  },
  {
    id: "10",
    name: "Isabella Green",
    status: statuses[2],
    department: departments[6],
    country: countries[0],
  },
  {
    id: "11",
    name: "Jack Black",
    status: statuses[1],
    department: departments[4],
    country: countries[5],
  },
  {
    id: "12",
    name: "Lily Scott",
    status: statuses[0],
    department: departments[2],
    country: countries[2],
  },
];
