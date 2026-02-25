export interface User {
  id: string;
  email: string | null;
  role: string | null;
  firstName: string | null;
  lastName: string | null;
  createdAt: string;
  memberId: string | null;
}
