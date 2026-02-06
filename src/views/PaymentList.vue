<template>
  <div class="page">
    <h2>Payments</h2>

    <!-- Filters -->
    <div class="filters">
      <input
        v-model.trim="searchId"
        type="number"
        min="1"
        placeholder="Search by Payment ID"
      />

      <select v-model="statusFilter">
        <option value="">All Status</option>
        <option>PENDING</option>
        <option>SUCCESS</option>
        <option>FAILED</option>
      </select>

      <select v-model="categoryFilter">
        <option value="">All Categories</option>
        <option>Subscription</option>
        <option>Shopping</option>
        <option>Utilities</option>
      </select>

      <router-link to="/payments/new" class="add-btn">
        + Add Payment
      </router-link>
    </div>

    <!-- Table Component -->
    <PaymentTable
      :payments="filteredPayments"
      :emptyMessage="emptyMessage"
      @view="goToDetail"
      @edit="editPayment"
      @delete="handleDelete"
    />
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex';
import PaymentTable from "../components/PaymentTable.vue";

export default {
  name: "PaymentList",
  components: { PaymentTable },

  data() {
    return {
      searchId: "",
      statusFilter: "",
      categoryFilter: "",
    };
  },

  computed: {
    ...mapState('payment', ['payments']),
    
    filteredPayments() {
      const searchId = this.searchId ? Number(this.searchId) : null;

      return this.payments.filter(p => {
        const matchesId = searchId ? p.id === searchId : true;
        return (
          matchesId &&
          (this.statusFilter ? p.status === this.statusFilter : true) &&
          (this.categoryFilter ? p.category === this.categoryFilter : true)
        );
      });
    },

    emptyMessage() {
      return this.searchId ? "Payment not found" : "No payments found";
    },
  },

  methods: {
    ...mapActions('payment', ['fetchPayments', 'deletePayment']),
    
    goToDetail(id) {
      this.$router.push(`/payments/${id}`);
    },

    editPayment(payment) {
      this.$router.push(`/payments/edit/${payment.id}`);
    },

    async handleDelete(id) {
      if (confirm('Are you sure you want to delete this payment?')) {
        try {
          await this.deletePayment(id);
        } catch (error) {
          console.error('Failed to delete payment:', error);
        }
      }
    },
  },
  
  mounted() {
    this.fetchPayments();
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

.filters {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  align-items: center;
}

.filters input {
  padding: 12px 16px;
  border: 2px solid rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  background: white;
  transition: all 0.2s ease;
}

.filters input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

select {
  padding: 12px 16px;
  border: 2px solid rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  background: white;
  cursor: pointer;
  transition: all 0.2s ease;
}

select:hover {
  border-color: #667eea;
  box-shadow: 0 4px 6px -1px rgba(102, 126, 234, 0.2);
}

select:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.add-btn {
  margin-left: auto;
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
</style>
