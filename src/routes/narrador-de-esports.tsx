import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/narrador-de-esports')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/narrador-de-esports"!</div>
}
