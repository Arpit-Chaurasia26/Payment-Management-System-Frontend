<template>
  <div class="page">
    <h2>{{ isEdit ? "Edit Payment" : "Create Payment" }}</h2>

    <form @submit.prevent="savePayment" class="form">
      <!-- User -->
      <label>User</label>
      <select v-model="payment.userName" required>
        <option disabled value="">Select User</option>
        <option v-for="user in users" :key="user.id" :value="user.name">
          {{ user.name }}
        </option>
      </select>

      <!-- Amount -->
      <label>Amount (₹)</label>
      <input type="number" v-model.number="payment.amount" />
      <span v-if="errors.amount" class="error">{{ errors.amount }}</span>

      <!-- Category -->
      <label>Category</label>
      <select v-model="payment.category" required>
        <option disabled value="">Select Category</option>
        <option>Subscription</option>
        <option>Shopping</option>
        <option>Utilities</option>
      </select>

      <!-- Status -->
      <label>Status</label>
      <select v-model="payment.status">
        <option>PENDING</option>
        <option>SUCCESS</option>
        <option>FAILED</option>
      </select>

      <!-- Buttons -->
      <div class="actions">
        <button type="submit">{{ isEdit ? "Update" : "Create" }}</button>
        <router-link to="/payments" class="cancel">Cancel</router-link>
      </div>
    </form>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';

export default {
  name: "PaymentForm",

  data() {
    return {
      payment: {
        userName: "",
        amount: null,
        category: "",
        status: "PENDING",
      },
      errors: {},
    };
  },

  computed: {
    ...mapState('payment', ['payments']),
    ...mapState('user', ['users']),
    
    isEdit() {
      return !!this.$route.params.id;
    },
  },

  mounted() {
    this.fetchUsers();
    
    if (this.isEdit) {
      const id = parseInt(this.$route.params.id);
      const existing = this.payments.find(p => p.id === id);
      if (existing) {
        this.payment = { ...existing };
      }
    }
  },

  methods: {
    ...mapActions('payment', ['addPayment', 'updatePayment']),
    ...mapActions('user', ['fetchUsers']),
    
    validate() {
      this.errors = {};

      if (this.payment.amount === null || this.payment.amount === undefined || this.payment.amount === "") {
        this.errors.amount = "Amount is required";
      } else if (this.payment.amount <= 0) {
        this.errors.amount = "Amount must be greater than 0";
      }

      return Object.keys(this.errors).length === 0;
    },

    async savePayment() {
      if (!this.validate()) return;

      try {
        if (this.isEdit) {
          await this.updatePayment(this.payment);
        } else {
          await this.addPayment(this.payment);
        }
        this.$router.push("/payments");
      } catch (error) {
        console.error('Failed to save payment:', error);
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
