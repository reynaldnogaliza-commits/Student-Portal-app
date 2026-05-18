/**
 * Auth — login & register logic
 */
const Auth = (() => {

  function login(username, password) {
    const user = DB.findUserByUsername(username);
    if (!user) return { success: false, message: 'User not found!' };
    if (user.password !== password) return { success: false, message: 'Invalid password!' };

    DB.setSession({
      id: user.id,
      username: user.username,
      fullname: user.fullname
    });

    return { success: true };
  }

  function register({ fullname, username, email, password }) {
    if (DB.findUserByUsername(username)) {
      return { success: false, message: 'Username already exists!' };
    }

    DB.addUser({ fullname, username, email, password });
    return { success: true };
  }

  return { login, register };
})();
