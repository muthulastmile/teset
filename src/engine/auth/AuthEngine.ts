// ```typescript
// import { AuthManager } from '../../manager/auth/AuthManager';
// import { User } from '../../model/User';

// export class AuthEngine {
//   private authManager: AuthManager;

//   constructor() {
//     this.authManager = new AuthManager();
//   }

//   async signIn(email: string, password: string): Promise<User> {
//     try {
//       return await this.authManager.signIn(email, password);
//     } catch (error) {
//       throw new Error('Authentication failed');
//     }
//   }

//   async signUp(email: string, password: string, name: string): Promise<User> {
//     try {
//       return await this.authManager.signUp(email, password, name);
//     } catch (error) {
//       throw new Error('Registration failed');
//     }
//   }

//   async signOut(): Promise<void> {
//     try {
//       await this.authManager.signOut();
//     } catch (error) {
//       throw new Error('Sign out failed');
//     }
//   }
// }
// ```
