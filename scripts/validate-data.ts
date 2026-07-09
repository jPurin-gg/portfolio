import { ZodError } from "zod";
import { validateLocalData } from "../src/lib/data";

try {
  const { site, projects } = validateLocalData();
  console.log(`Data OK: ${site.name}, ${projects.length} project(s)`);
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
