<template>
  <span :class="badgeClass">
    {{ status }}
  </span>
</template>

<script>
export default {
  name: "StatusBadge",
  props: {
    status: {
      type: String,
      required: true,
    },
  },
  computed: {
    badgeClass() {
      const status = this.status.toUpperCase();
      return {
        badge: true,
        success: status === "SUCCESS",
        pending: status === "PENDING",
        failed: status === "FAILED",
        active: status === "ACTIVE",
        blocked: status === "BLOCKED",
      };
    },
  },
};
</script>

<style scoped>
.badge {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: white;
  text-transform: uppercase;
  display: inline-block;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.success {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}

.pending {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}

.failed {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}

.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.blocked {
  background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%);
}
</style>
