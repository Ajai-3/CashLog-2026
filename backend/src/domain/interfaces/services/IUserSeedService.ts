export interface IUserSeedService {
  seedForUser(userId: string): Promise<void>
}
