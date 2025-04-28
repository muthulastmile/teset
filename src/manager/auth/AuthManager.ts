// ```typescript
// import { supabase } from '../../lib/supabase';
// import { User, UserCredentials } from '../../model/User';

// export class AuthManager {
//   async signIn({ email, password }: UserCredentials): Promise<User> {
//     const { data, error } = await supabase.auth.signInWithPassword({
//       email,
//       password,
//     });

//     if (error) throw error;
//     return data.user as User;
//   }

//   async signUp({ email, password }: UserCredentials, name: string): Promise<User> {
//     const { data, error } = await supabase.auth.signUp({
//       email,
//       password,
//       options: {
//         data: { name },
//       },
//     });

//     if (error) throw error;
//     return data.user as User;
//   }

//   async signOut(): Promise<void> {
//     const { error } = await supabase.auth.signOut();
//     if (error) throw error;
//   }
// }
// ```
