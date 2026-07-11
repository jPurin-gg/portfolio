import { ZodError } from "zod";
import { validateLocalData } from "../src/lib/data";

try {
  const data = validateLocalData();
  console.log(
    `Data OK: ${data.profile.name}, ${data.skills.length} skill(s), ${data.workExperiences.length} work experience(s)`
  );
} catch (error) {
  if (error instanceof ZodError) {
    console.error("Data validation failed:");
    for (const issue of error.issues) {
      console.error(`- ${issue.path.join(".") || "(root)"}: ${issue.message}`);
    }
    process.exit(1);
  }

  throw error;
}
