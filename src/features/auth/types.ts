export interface LoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  gender: string;
  image: string;
  accessToken: string;
  refreshToken: string;
}

export type User = Omit<LoginResponse, "accessToken" | "refreshToken">;
export type Me = User & {
  lastName: string;
  address: {
    address: string;
    city: string;
    country: string;
  };
};
export type RegisterResponse = Omit<User, "gender" | "image"> & {
  password: string;
};
