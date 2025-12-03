export type User = {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
  joinDate: string;
};

export const users: User[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Admin", department: "IT", status: "Active", joinDate: "2022-01-15" },
  { id: 2, name: "Bob Smith", email: "bob@example.com", role: "User", department: "Sales", status: "Active", joinDate: "2022-03-20" },
  { id: 3, name: "Charlie Brown", email: "charlie@example.com", role: "Guest", department: "Marketing", status: "Inactive", joinDate: "2021-11-10" },
  { id: 4, name: "Diana Prince", email: "diana@example.com", role: "Manager", department: "HR", status: "Active", joinDate: "2020-07-01" },
  { id: 5, name: "Ethan Hunt", email: "ethan@example.com", role: "User", department: "Operations", status: "Active", joinDate: "2023-02-14" },
  { id: 6, name: "Fiona Green", email: "fiona@example.com", role: "User", department: "Finance", status: "Active", joinDate: "2022-09-05" },
  { id: 7, name: "George Wilson", email: "george@example.com", role: "Admin", department: "IT", status: "Active", joinDate: "2021-05-18" },
  { id: 8, name: "Hannah Lee", email: "hannah@example.com", role: "User", department: "Sales", status: "Inactive", joinDate: "2023-01-22" },
  { id: 9, name: "Ian Malcolm", email: "ian@example.com", role: "User", department: "Research", status: "Active", joinDate: "2022-06-30" },
  { id: 10, name: "Julia Roberts", email: "julia@example.com", role: "Manager", department: "Marketing", status: "Active", joinDate: "2020-12-12" },
  { id: 11, name: "Kevin Hart", email: "kevin@example.com", role: "User", department: "Operations", status: "Active", joinDate: "2023-04-07" },
  { id: 12, name: "Laura Palmer", email: "laura@example.com", role: "Guest", department: "Support", status: "Inactive", joinDate: "2021-08-25" },
];

export const userColumns = [
  { key: "id" as const, label: "ID", sortable: true },
  { key: "name" as const, label: "Name", sortable: true },
  { key: "email" as const, label: "Email", sortable: true },
  { key: "role" as const, label: "Role", sortable: true },
  { key: "department" as const, label: "Department", sortable: true },
  { key: "status" as const, label: "Status", sortable: true },
  { key: "joinDate" as const, label: "Join Date", sortable: true },
];
