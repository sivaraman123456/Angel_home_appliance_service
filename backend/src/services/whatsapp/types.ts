export interface BookingConfirmationPayload {
  mobile: string;
  customerName: string;
  bookingId: string;
  applianceService: string;
  preferredVisitDate: string;
}

export interface WhatsAppSendResult {
  ok: boolean;
  provider: "meta" | "mock";
  messageId?: string;
  attempts: number;
  errorCode?: string;
  errorMessage?: string;
}

export interface WhatsAppProvider {
  readonly name: "meta" | "mock";
  sendBookingConfirmation(
    payload: BookingConfirmationPayload
  ): Promise<WhatsAppSendResult>;
}
