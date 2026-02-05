<template>
  <div class="page">
    <h2>Create User</h2>

    <form @submit.prevent="saveUser" class="form">
      <label>Name</label>
      <input v-model="user.name" required />

      <label>Email</label>
      <input v-model="user.email" type="email" />
      <span v-if="errors.email" class="error">{{ errors.email }}</span>

      <label>Role</label>
      <select v-model="user.role">
        <option>ADMIN</option>
        <option>USER</option>
      </select>

      <label>Status</label>
      <select v-model="user.status">
        <option>ACTIVE</option>
        <option>BLOCKED</option>
      </select>

      <div class="actions">
        <button type="submit">Create</button>
        <router-link to="/users" class="cancel">Cancel</router-link>
      </div>
    </form>
  </div>
</template>

<script>
import { mapActions } from 'vuex';

export default {
  name: "UserForm",
  data() {
    return {
      user: {
        name: "",
        email: "",
        role: "USER",
        status: "ACTIVE",
      },
      errors: {},
    };
  },
  methods: {
    ...mapActions('user', ['addUser']),
    
    validate() {
      this.errors = {};

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(this.user.email)) {
        this.errors.email = "Enter a valid email";
      }

      return Object.keys(this.errors).length === 0;
    },
    async saveUser() {
      if (!this.validate()) return;

      try {
        await this.addUser(this.user);
        this.$router.push("/users");
      } catch (error) {
        console.error('Failed to add user:', error);
      }
    },
  },
};
</script>

<style scoped>
.page {
  max-width: 600px;
  margin: 0 auto;
}

h2 {
  font-size: 28px;
  font-weight: 700;
  color: white;
  margin-bottom: 24px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.form {
  background: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

label {
  font-weight: 600;
  color: #475569;
  font-size: 14px;
  margin-bottom: -12px;
}

input,
select {
  padding: 12px 16px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 15px;
  transition: all 0.2s ease;
  font-family: inherit;
}

input:focus,
select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.error {
  color: #ef4444;
  font-size: 13px;
  margin-top: -12px;
  font-weight: 500;
}

.actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}

button {
  flex: 1;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px -1px rgba(102, 126, 234, 0.3);
}

button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -10px rgba(102, 126, 234, 0.6);
}

.cancel {
  flex: 1;
  background: #e2e8f0;
  color: #475569;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
  text-align: center;
  font-weight: 600;
  transition: all 0.2s ease;
}

.cancel:hover {
  background: #cbd5e1;
}
</style>
