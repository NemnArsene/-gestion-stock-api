export class ConnectionOtpEvent {
  code: number;
  email: string;
  constructor(public userOtpCode: number, public userMail: string) {
    (this.code = userOtpCode), (this.email = userMail);
  }
}
