import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/caster-esports')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/caster-esports"!</div>
}
