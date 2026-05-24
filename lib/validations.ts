import { z } from 'zod';

export interface ContactFormMessages {
  nameMin: string;
  emailInvalid: string;
  phoneMin: string;
  subjectMin: string;
  messageMin: string;
}

export function createContactSchema(messages: ContactFormMessages) {
  return z.object({
    name: z.string().min(2, { message: messages.nameMin }),
    email: z.string().email({ message: messages.emailInvalid }),
    phone: z.string().min(8, { message: messages.phoneMin }),
    subject: z.string().min(3, { message: messages.subjectMin }),
    message: z.string().min(10, { message: messages.messageMin }),
  });
}

export type ContactFormData = z.infer<ReturnType<typeof createContactSchema>>;
