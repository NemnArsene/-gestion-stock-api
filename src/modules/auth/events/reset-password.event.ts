export class ResetPasswordEvent {
  constructor(
    public email: string,
    public username: string,
    public reset_url: string
  ){}
}