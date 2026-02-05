<template>
  <nav class="navbar">
    <div class="nav-left">
      <h1 class="logo">PayFlow Admin</h1>
    </div>

    <div class="nav-links">
      <router-link to="/users" class="nav-link" active-class="active">
        Users
      </router-link>

      <router-link to="/payments" class="nav-link" active-class="active">
        Payments
      </router-link>
    </div>
  </nav>
</template>

<script>
export default {
  name: "AppNavbar",
};
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 32px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  border-bottom: 2px solid rgba(102, 126, 234, 0.2);
}

.logo {
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  gap: 8px;
}

.nav-link {
  text-decoration: none;
  color: #64748b;
  font-weight: 600;
  font-size: 15px;
  padding: 10px 20px;
  border-radius: 8px;
  transition: all 0.2s ease;
}

.nav-link:hover {
  background: #f1f5f9;
  color: #667eea;
}

.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 6px -1px rgba(102, 126, 234, 0.3);
}

/* Responsive */
@media (max-width: 600px) {
  .navbar {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    padding: 16px;
  }

  .nav-links {
    width: 100%;
    justify-content: space-around;
  }
}
</style>
