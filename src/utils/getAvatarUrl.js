export function getAvatarUrl(user, token) {
  if (!token || !user) return null;
  if (user.avatar) return user.avatar;
  return `https://i.pravatar.cc/200?u=${user.email || "guest"}`;
}
