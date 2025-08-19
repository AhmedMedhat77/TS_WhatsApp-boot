import axiosInstance from "../axios";

/*
Notes: 
1- have to send Template message if user has never respond back to you or not in contact ##initial send 
2- if user has respond back to you or in contact type = text
3- we can send media if user has respond back to you or in contact type = media
*/

type LanguageCode = "en_US" | "ar_EG";
type TemplateName =
  | "appointment_confirmation"
  | "appointment_reminder"
  | "appointment_reschedule"
  | "appointment_cancellation"
  | "hello_world";

interface Template {
  name: TemplateName;
  language: {
    code: LanguageCode;
  };
}

interface SendTemplateMessageParams {
  messaging_product?: string;
  to: string;
  type?: "text" | "template" | "image";
  template?: Template;
}

interface WhatsAppResponse {
  messaging_product: string;
  contacts: Array<{ input: string; wa_id: string }>;
  messages: Array<{ id: string; message_status: string }>;
}

export async function sendWhatsappMessage(
  props: SendTemplateMessageParams
): Promise<WhatsAppResponse> {
  const payload = {
    messaging_product: props.messaging_product || "whatsapp",
    to: props.to,
    type: props.type || "template",
    template: props.template,
  };

  const response = await axiosInstance.post<WhatsAppResponse>("/messages", payload);

  return response.data;
}
