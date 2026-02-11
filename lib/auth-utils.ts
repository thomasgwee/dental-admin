export const broadcastRoleChange = (role: string | null) => {
    if (typeof window !== 'undefined') {
      if (role) {
        localStorage.setItem('userRole', role);
      } else {
        localStorage.removeItem('userRole');
      }
      // Dispatch a custom event that the Sidebar can "hear"
      window.dispatchEvent(new Event('role-changed'));
    }
  };