// Format the user's full name
export function fullName(user) {
  return (
    [user.name.firstname, user.name.lastname].filter(Boolean).join(" ") ||
    user.username ||
    "Unnamed user"
  );
}

// Generate initials for the user avatar
export function initials(user) {
  return fullName(user)
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

// Filter users by name, username, email or city
export function filterUsers(users, query) {
  const term = query.trim().toLowerCase();

  return users.filter((user) =>
    [fullName(user), user.username, user.email, user.address.city].some(
      (value) => value.toLowerCase().includes(term),
    ),
  );
}
