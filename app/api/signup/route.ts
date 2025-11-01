import { handleUserSignup } from '@/app/use-signup';
import { start } from 'workflow/api';

export async function POST(request: Request) {
  const { email } = await request.json();
  await start(handleUserSignup, [ email ]);
  return Response.json({ message: "user signup workflow started" });
}