'use server'
// src/actions/contact.ts
import { z } from 'zod'
import { Resend } from 'resend'

const contactSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50),
  email: z
    .string()
    .trim()
    .max(254)
    .email('Please enter a valid email address')
    .refine((v) => !/[\r\n]/.test(v), 'Invalid email'),
  subject: z
    .string()
    .trim()
    .min(3, 'Subject must be at least 3 characters')
    .max(100)
    .refine((v) => !/[\r\n]/.test(v), 'Invalid subject'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must not exceed 1000 characters'),
})

export interface ContactFormState {
  success: boolean
  message: string
  errors?: Record<string, string[]>
}

export async function submitContactForm(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  // Honeypot: bot protection
  if (formData.get('website')) {
    return { success: false, message: 'Submission rejected.' }
  }

  const parsed = contactSchema.safeParse({
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
  })

  if (!parsed.success) {
    return {
      success: false,
      message: 'Please fix the errors below.',
      errors: parsed.error.flatten().fieldErrors,
    }
  }

  try {
    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) throw new Error('RESEND_API_KEY is not set')

    const { firstName, lastName, email, subject, message } = parsed.data
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from:
        process.env.RESEND_FROM ?? 'Kingsland Website <onboarding@resend.dev>',
      to: process.env.CONTACT_EMAIL ?? 'kingslanddistributors.ug@gmail.com',
      replyTo: email,
      subject: `Contact Form: ${subject}`,
      text: `From: ${firstName} ${lastName} <${email}>\n\n${message}`,
    })
    if (error) throw new Error(error.message)

    return {
      success: true,
      message: "Thank you! We'll be in touch within 24 hours.",
    }
  } catch (err) {
    console.error('Contact form email failed:', err)
    return {
      success: false,
      message:
        'Something went wrong. Please try again or contact us via WhatsApp.',
    }
  }
}
