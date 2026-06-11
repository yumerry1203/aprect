import { Outlet, createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_authenticated/events/$id/schedule/$scheduleId/detail'
)({
  component: () => <Outlet />,
})