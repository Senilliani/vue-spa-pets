import type { NavigationGuard, RouteLocationNormalized } from 'vue-router'

const isAuthenticatedGuard = (to: RouteLocationNormalized, from: RouteLocationNormalized) => {
  const userId = localStorage.getItem('userId')

  console.log(to.path)

  localStorage.setItem('last-path', to.path)

  if (!userId) {
    return { name: 'login' }
  }

  return true
}

export default isAuthenticatedGuard
