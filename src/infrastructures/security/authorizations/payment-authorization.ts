import { PaymentAction } from '../actions';

export class PaymentAuthorization {
  static canCreate(userRole: string): boolean {
    return ['ADMIN', 'MANAGER'].includes(userRole);
  }

  static canView(userRole: string): boolean {
    return ['ADMIN', 'MANAGER', 'CLIENT'].includes(userRole);
  }

  static canUpdate(userRole: string): boolean {
    return ['ADMIN', 'MANAGER'].includes(userRole);
  }

  static canDelete(userRole: string): boolean {
    return ['ADMIN'].includes(userRole);
  }

  static canProcess(userRole: string): boolean {
    return ['ADMIN', 'MANAGER'].includes(userRole);
  }

  static canRefund(userRole: string): boolean {
    return ['ADMIN'].includes(userRole);
  }

  static canValidate(userRole: string): boolean {
    return ['ADMIN', 'MANAGER'].includes(userRole);
  }
}
