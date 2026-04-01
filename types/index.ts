export type UserRole = 'student' | 'instructor' | 'admin';

export interface InternalUser {
  _id: string;
  auth0Id: string;
  email: string;
  name: string;
  picture: string;
  phone: string;
  role: UserRole;
}

export interface ServiceEvent {
  type: string;
  payload: Record<string, any>;
  timestamp: string;
  serviceId: string;
}
