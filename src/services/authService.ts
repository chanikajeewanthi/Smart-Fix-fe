import  {IUser}  from "../types/IUser";

export const getUser = (): IUser | null => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const getRole = () => {
  return getUser()?.role;
};

export const logout = () => {
  localStorage.clear();
  window.location.href = "/login";
};
