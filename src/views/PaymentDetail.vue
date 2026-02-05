<template>
  <div class="page" v-if="payment">
    <h2>Payment Details</h2>

    <div class="card">
      <p><strong>ID:</strong> {{ payment.id }}</p>
      <p><strong>User:</strong> {{ payment.userName }}</p>
      <p><strong>Amount:</strong> ₹{{ payment.amount }}</p>
      <p><strong>Category:</strong> {{ payment.category }}</p>
      <p>
        <strong>Status:</strong>
        <StatusBadge :status="payment.status" />
      </p>
      <p><strong>Date:</strong> {{ payment.date }}</p>
    </div>

    <div class="actions">
      <router-link :to="`/payments/edit/${payment.id}`" class="edit-btn">
        Edit
      </router-link>
      <router-link to="/payments" class="back-btn">
        Back
      </router-link>
    </div>
  </div>

  <p v-else class="not-found">Payment not found</p>
</template>

<script>
import { mapState } from 'vuex';
import StatusBadge from "../components/StatusBadge.vue";

export default {
  name: "PaymentDetail",
  components: { StatusBadge },

  computed: {
    ...mapState('payment', ['payments']),
    
    payment() {
      const id = parseInt(this.$route.params.id);
      return this.payments.find(p => p.id === id) || null;
    },
  },
};
</script>

<style scoped>
.page {
  max-width: 700px;
  margin: 0 auto;
}

h2 {
  font-size: 28px;
  font-weight: 700;
  color: white;
  margin-bottom: 24px;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.card {
  background: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  line-height: 2;
}

.card p {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f1f5f9;
}

.card p:last-child {
  border-bottom: none;
}

.card strong {
  color: #475569;
  min-width: 100px;
  font-weight: 600;
}

.actions {
  margin-top: 24px;
  display: flex;
  gap: 12px;
}

.edit-btn {
  flex: 1;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  text-decoration: none;
  text-align: center;
  font-weight: 600;
  transition: all 0.2s ease;
  box-shadow: 0 4px 6px -1px rgba(102, 126, 234, 0.3);
}

.edit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px -10px rgba(102, 126, 234, 0.6);
}

.back-btn {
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

.back-btn:hover {
  background: #cbd5e1;
}

.not-found {
  color: white;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  padding: 40px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  backdrop-filter: blur(10px);
}
</style>
