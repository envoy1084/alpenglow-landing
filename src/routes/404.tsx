import { createFileRoute } from "@tanstack/react-router"
import { Missing } from "../sections/Missing.tsx"

export const Route = createFileRoute("/404")({ component: Missing })
