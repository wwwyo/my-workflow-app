import { FatalError, sleep } from "workflow";

export async function handleUserSignup(email: string) {
 "use workflow";

 const user = await createUser(email);
 await sendWelcomeEmail(user);

 await sleep("5s"); // Pause for 5s - doesn't consume any resources
 await sendOnboardingEmail(user);

 return { userId: user.id, status: "onboarded" };
}

async function createUser(email: string) {
  "use step"

  console.log("createUser", email);
  return { id: crypto.randomUUID(), email };
}

async function sendWelcomeEmail(user: { id: string; email: string }) {
  "use step";

  console.log("sendWelcomeEmail", user);

  if (Math.random() < 0.3) {
    throw new Error("Failed to send welcome email");
  }
}

async function sendOnboardingEmail(user: { id: string; email: string }) {
  "use step";

  if (!user.email.includes("@example.com")) {
    throw new FatalError(`Invalid email: ${user.email}`);
  }

  console.log("sendOnboardingEmail", user);
}