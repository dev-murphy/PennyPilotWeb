export default defineNuxtRouteMiddleware((to) => {
  const { loggedIn } = useUserSession();
  
  if (to.path.startsWith("/auth") && loggedIn.value) {
    return navigateTo("/dashboard");
  } else if (!to.path.startsWith("/auth") && !loggedIn.value) {
    return navigateTo("/auth/login");
  }
})