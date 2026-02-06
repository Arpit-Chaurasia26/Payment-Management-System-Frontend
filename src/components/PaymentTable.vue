<template>
  <div class="table-container">
    <table class="payment-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>User</th>
          <th>Amount</th>
          <th>Category</th>
          <th>Status</th>
          <th>Date</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="payment in payments" :key="payment.id">
          <td>{{ payment.id }}</td>
          <td>{{ payment.userName }}</td>
          <td>₹{{ payment.amount }}</td>
          <td>{{ payment.category }}</td>
          <td>
            <StatusBadge :status="payment.status" />
          </td>
          <td>{{ payment.date }}</td>
          <td class="actions">
            <button @click="$emit('view', payment.id)">View</button>
            <button @click="$emit('edit', payment)">Edit</button>
            <button class="delete" @click="$emit('delete', payment.id)">
              Delete
            </button>
          </td>
        </tr>

        <tr v-if="payments.length === 0">
          <td colspan="7" class="empty">{{ emptyMessage }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import StatusBadge from "./StatusBadge.vue";

export default {
  name: "PaymentTable",
  components: { StatusBadge },
  props: {
    payments: {
      type: Array,
      required: true,
    },
    emptyMessage: {
      type: String,
      default: "No payments found",
    },
  },
};
</script>

<style scoped>
.table-container {
  overflow-x: auto;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
}

.payment-table {
  width: 100%;
  border-collapse: collapse;
  background: white;
}

.payment-table th,
.payment-table td {
  padding: 16px;
  text-align: left;
  border-bottom: 1px solid #f1f5f9;
}

.payment-table th {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  position: sticky;
  top: 0;
}

.payment-table tbody tr {
  transition: all 0.2s ease;
}

.payment-table tbody tr:hover {
  background: #f8fafc;
  transform: scale(1.005);
}

.payment-table tbody tr:last-child td {
  border-bottom: none;
}

.actions {
  display: flex;
  gap: 8px;
}

.actions button {
  padding: 8px 14px;
  border: none;
  border-radius: 6px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.actions button:first-child {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 2px 4px rgba(102, 126, 234, 0.2);
}

.actions button:first-child:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
}

.actions button:nth-child(2) {
  background: linear-gradient(135deg, #3b82f6 0%, #2563eb 100%);
  color: white;
  box-shadow: 0 2px 4px rgba(59, 130, 246, 0.2);
}

.actions button:nth-child(2):hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(59, 130, 246, 0.3);
}

.actions button.delete {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  color: white;
  box-shadow: 0 2px 4px rgba(239, 68, 68, 0.2);
}

.actions button.delete:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 8px rgba(239, 68, 68, 0.3);
}

.empty {
  text-align: center;
  padding: 40px;
  color: #94a3b8;
  font-style: italic;
  font-size: 15px;
}
</style>
