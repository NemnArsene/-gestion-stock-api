"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SwitchAction = exports.ScheduleAction = exports.PaymentAction = exports.OrderAction = exports.UserAction = void 0;
var UserAction;
(function (UserAction) {
    UserAction["CREATE"] = "create_user";
    UserAction["UPDATE"] = "update_user";
    UserAction["VIEW"] = "view_user";
    UserAction["DELETE"] = "delete_user";
    UserAction["ENABLE"] = "enable_user";
    UserAction["DISABLE"] = "disable_user";
    UserAction["CHANGE_PASSWORD"] = "change_password";
    UserAction["VALIDATE_USER"] = "validate_user";
})(UserAction || (exports.UserAction = UserAction = {}));
var OrderAction;
(function (OrderAction) {
    OrderAction["CREATE"] = "CREATE";
    OrderAction["UPDATE"] = "UPDATE";
    OrderAction["VIEW"] = "VIEW";
    OrderAction["DELETE"] = "DELETE";
    OrderAction["CANCEL"] = "CANCEL";
    OrderAction["ASSIGN"] = "ASSIGN";
    OrderAction["VALIDATE"] = "VALIDATE";
    OrderAction["COMPLETE"] = "COMPLETE";
    OrderAction["VIEW_EMPLOYEES"] = "VIEW_EMPLOYEES";
})(OrderAction || (exports.OrderAction = OrderAction = {}));
var PaymentAction;
(function (PaymentAction) {
    PaymentAction["CREATE"] = "CREATE";
    PaymentAction["UPDATE"] = "UPDATE";
    PaymentAction["VIEW"] = "VIEW";
    PaymentAction["DELETE"] = "DELETE";
    PaymentAction["PROCESS"] = "PROCESS";
    PaymentAction["REFUND"] = "REFUND";
    PaymentAction["VALIDATE"] = "VALIDATE";
    PaymentAction["MY_ACCOUNT"] = "MY_ACCOUNT";
    PaymentAction["ORANGE_MONEY"] = "ORANGE_MONEY";
    PaymentAction["MOBILE_MONEY"] = "MOBILE_MONEY";
    PaymentAction["VISA"] = "VISA";
    PaymentAction["CREDIT"] = "CREDIT";
})(PaymentAction || (exports.PaymentAction = PaymentAction = {}));
var ScheduleAction;
(function (ScheduleAction) {
    ScheduleAction["CREATE"] = "CREATE";
    ScheduleAction["UPDATE"] = "UPDATE";
    ScheduleAction["VIEW"] = "VIEW";
    ScheduleAction["DELETE"] = "DELETE";
    ScheduleAction["ASSIGN"] = "ASSIGN";
    ScheduleAction["CONFIRM"] = "CONFIRM";
    ScheduleAction["COMPLETE"] = "COMPLETE";
    ScheduleAction["CANCEL"] = "CANCEL";
})(ScheduleAction || (exports.ScheduleAction = ScheduleAction = {}));
var SwitchAction;
(function (SwitchAction) {
    SwitchAction["ENABLE"] = "ENABLE";
    SwitchAction["DISABLE"] = "DISABLE";
    SwitchAction["TOGGLE"] = "TOGGLE";
})(SwitchAction || (exports.SwitchAction = SwitchAction = {}));
//# sourceMappingURL=actions.js.map