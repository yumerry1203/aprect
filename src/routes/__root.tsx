import { Outlet, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { ENV } from '@/shared/config/env'
import { NotFound } from '@/shared/ui/error-page'

const RootComponent = () => {
  return (
    <>
      <Outlet />
      {ENV.IS_DEV && <TanStackRouterDevtools />}
    </>
  )
}
RootComponent.displayName = "RootComponent"

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFound,
})
