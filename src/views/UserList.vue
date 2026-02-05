<template>
  <div class="page">
    <h2>Users</h2>

    <router-link to="/users/new" class="add-btn">+ Add User</router-link>

    <table class="user-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Status</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="user in users" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td><span class="role-badge">{{ user.role }}</span></td>
          <td>
            <StatusBadge :status="user.status" />
          </td>
        </tr>

        <tr v-if="users.length === 0">
          <td colspan="5" class="empty">No users available</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';
import StatusBadge from '../components/StatusBadge.vue';

export default {
  name: "UserList",
  
  components: {
    StatusBadge,
  },
  
  computed: {
    ...mapState('user', ['users']),
  },
  
  methods: {
    ...mapActions('user', ['fetchUsers']),
  },
  
  mounted() {
    this.fetchUsers();
  },
};
</script>

<style scoped>
.page {
  padding: 0;
}

h2 {
  font-size: 28px;
  font-weight: 700;
  color: white;
  margin-bottom: 20px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.add-btn {
  display: inline-block;
  margin-bottom: 16px;
  padding: 12px 24px;
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
  text-decoration: none;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px -1px rgba(16, 185, 129, 0.3);
}

.add-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -10px rgba(16, 185, 129, 0.6);
}

.user-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.user-table th,
.user-table td {
  padding: 16px;
  text-align: left;
  border-bottom: 1px solid #f1f5f9;
}

.user-table th {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.user-table tbody tr {
  transition: all 0.2s ease;
}

.user-table tbody tr:hover {
  background: #f8fafc;
  transform: scale(1.01);
}

.user-table tbody tr:last-child td {
  border-bottom: none;
}

.role-badge {
  display: inline-block;
  padding: 6px 14px;
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);
}

.empty {
  text-align: center;
  padding: 32px;
  color: #94a3b8;
  font-style: italic;
}
</style>
