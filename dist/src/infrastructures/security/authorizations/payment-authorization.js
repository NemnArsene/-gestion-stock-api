"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentAuthorization = void 0;
class PaymentAuthorization {
    static canCreate(userRole) {
        return ['ADMIN', 'MANAGER'].includes(userRole);
    }
    static canView(userRole) {
        return ['ADMIN', 'MANAGER', 'CLIENT'].includes(userRole);
    }
    static canUpdate(userRole) {
        return ['ADMIN', 'MANAGER'].includes(userRole);
    }
    static canDelete(userRole) {
        return ['ADMIN'].includes(userRole);
    }
    static canProcess(userRole) {
        return ['ADMIN', 'MANAGER'].includes(userRole);
    }
    static canRefund(userRole) {
        return ['ADMIN'].includes(userRole);
    }
    static canValidate(userRole) {
        return ['ADMIN', 'MANAGER'].includes(userRole);
    }
}
exports.PaymentAuthorization = PaymentAuthorization;
//# sourceMappingURL=payment-authorization.js.map