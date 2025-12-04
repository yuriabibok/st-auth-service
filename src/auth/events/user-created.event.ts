export interface UserCreatedEvent {
  userId: string;
  email: string;
  provider: string;
  createdAt: Date;
}
