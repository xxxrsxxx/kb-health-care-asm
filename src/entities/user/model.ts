export interface User {
  name: string;
  memo: string;
}

// User Actions or Utilities can be added here
export const getBriefUserName = (user: User) => {
  return user.name.slice(0, 1).toUpperCase();
};
