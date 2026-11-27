
// import { createServerClient } from "@supabase/ssr";
// import { cookies } from "next/headers";

// const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
// const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

// export const createClient = (cookieStore: Awaited<ReturnType<typeof cookies>>) => {
//   return createServerClient(
//     supabaseUrl!,
//     supabaseKey!,
//     {
//       cookies: {
//         getAll() {
//           return cookieStore.getAll()
//         },
//         setAll(cookiesToSet) {
//           try {
//             cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
//           } catch {
//             // The `setAll` method was called from a Server Component.
//             // This can be ignored if you have middleware refreshing
//             // user sessions.
//           }
//         },
//       },
//     },
//   );
// };

    // import { createServerClient } from "@supabase/ssr";
    // import type { NextApiRequest, NextApiResponse } from "next";
    // import { parse, serialize } from "cookie";

    // const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    // const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

    // export const createClient = (
    //   req: NextApiRequest,
    //   res: NextApiResponse
    // ) => {
    //   return createServerClient(
    //     supabaseUrl,
    //     supabaseKey,
    //     {
    //       cookies: {
    //         getAll() {
    //           return Object.entries(
    //             parse(req.headers.cookie ?? "")
    //           ).map(([name, value]) => ({
    //             name,
    //             value,
    //           }));
    //         },

    //         setAll(cookiesToSet) {
    //           const existingCookies = res.getHeader("Set-Cookie");
    //           const newCookies = cookiesToSet.map(({ name, value, options }) =>
    //             serialize(name, value, options)
    //           );

    //           const previousCookies = Array.isArray(existingCookies)
    //             ? existingCookies
    //             : existingCookies
    //               ? [String(existingCookies)]
    //               : [];

    //           res.setHeader("Set-Cookie", [
    //             ...previousCookies,
    //             ...newCookies,
    //           ]);
    //         },
    //       },
    //     }
    //   );
    // };
