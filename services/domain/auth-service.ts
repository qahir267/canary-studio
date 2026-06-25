import { UserRepository } from "@/services/data/repositories";
import { hashPassword, verifyPassword } from "@/lib/password";
import { provisionWorkspaceForUser } from "@/services/domain/workspace-provisioning";

const userRepository = new UserRepository();

export class AuthService {
  async registerUser(input: { name: string; email: string; password: string }) {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw new Error("An account with that email already exists.");
    }

    const user = await userRepository.create({
      email: input.email,
      passwordHash: hashPassword(input.password),
      name: input.name,
      avatarUrl: null,
      role: "member",
      isGuest: false,
    });

    await provisionWorkspaceForUser(user.id, user.name);
    return user;
  }

  async loginUser(input: { email: string; password: string }) {
    const user = await userRepository.findByEmail(input.email);
    if (!user || !user.passwordHash || !verifyPassword(input.password, user.passwordHash)) {
      throw new Error("Invalid email or password.");
    }

    await provisionWorkspaceForUser(user.id, user.name);
    return user;
  }

  async createGuestUser() {
    const user = await userRepository.create({
      email: `guest+${Date.now()}@canary.local`,
      passwordHash: null,
      name: "Guest User",
      avatarUrl: null,
      role: "guest",
      isGuest: true,
    });

    await provisionWorkspaceForUser(user.id, user.name);
    return user;
  }

  async getUserById(userId: string) {
    return userRepository.findById(userId);
  }
}

export const authService = new AuthService();
