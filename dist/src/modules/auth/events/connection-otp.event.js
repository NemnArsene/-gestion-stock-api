"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectionOtpEvent = void 0;
class ConnectionOtpEvent {
    constructor(userOtpCode, userMail) {
        this.userOtpCode = userOtpCode;
        this.userMail = userMail;
        (this.code = userOtpCode), (this.email = userMail);
    }
}
exports.ConnectionOtpEvent = ConnectionOtpEvent;
//# sourceMappingURL=connection-otp.event.js.map