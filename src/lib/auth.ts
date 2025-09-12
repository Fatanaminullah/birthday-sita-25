export const AUTH_PASSWORD = "bebeendudganteng1315";

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;

  const token = localStorage.getItem("auth_token");
  return token === AUTH_PASSWORD;
}

export function authenticate(password: string): boolean {
  if (password === AUTH_PASSWORD) {
    localStorage.setItem("auth_token", AUTH_PASSWORD);
    return true;
  }
  return false;
}

export function logout(): void {
  localStorage.removeItem("auth_token");
}

export function getProtectedPages(): string[] {
  return ["/", "/game", "/quiz", "/guess-the-friend"];
}

export function isProtectedRoute(pathname: string): boolean {
  const protectedPages = getProtectedPages();
  return protectedPages.some((page) => {
    if (page === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(page);
  });
}
