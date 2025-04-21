export interface User {
  id: number;
  fullName: string;
  email: string;
  password: string;
  age: number;
  gender: string;
  phoneNumber: string;
  address: string;
  city: string;
  country: string;
  dateOfBirth: Date;
  role: string;
  watchList?: number[];
  historyList?: number[];
  friends?: number[];
}
