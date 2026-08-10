export type Country = {
  name: string;
  value: string;
};

export type Department = {
  name: string;
  value: string;
};

export type Status = {
  name: string;
  value: string;
};

export type User = {
  id: string;
  name: string;
  status: Status;
  department: Department;
  country: Country;
};
