export declare class PaymentAuthorization {
    static canCreate(userRole: string): boolean;
    static canView(userRole: string): boolean;
    static canUpdate(userRole: string): boolean;
    static canDelete(userRole: string): boolean;
    static canProcess(userRole: string): boolean;
    static canRefund(userRole: string): boolean;
    static canValidate(userRole: string): boolean;
}
