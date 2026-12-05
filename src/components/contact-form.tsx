'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { toast } from '@/utils/use-toast'

const fieldClass =
    'w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-[15px] text-foreground placeholder:text-muted-foreground/80 focus:border-ledger focus:outline-none focus:ring-2 focus:ring-ledger/25 transition-colors'

export function ContactForm({ email }: { email: string }) {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' })
    const [isSending, setIsSending] = useState(false)

    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_KEY
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        if (!publicKey || !templateId || !serviceId) {
            toast({
                title: 'Message not sent',
                description: `The form is not connected yet. Email ${email} instead.`,
                variant: 'destructive',
                duration: 6000,
            })
            return
        }

        setIsSending(true)
        try {
            await emailjs.send(
                serviceId,
                templateId,
                {
                    title: 'Message from My Portfolio Website',
                    time: new Date().toLocaleString(),
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                },
                publicKey
            )
            toast({ title: 'Message sent', description: 'Thanks. I will reply to the email you gave.' })
            setFormData({ name: '', email: '', message: '' })
        } catch (error) {
            console.error(error)
            toast({
                title: 'Message not sent',
                description: `The email service did not respond. Try again, or email ${email}.`,
                variant: 'destructive',
                duration: 6000,
            })
        } finally {
            setIsSending(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
                        Your name
                    </label>
                    <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={fieldClass}
                    />
                </div>
                <div>
                    <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                        Work email
                    </label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={fieldClass}
                    />
                </div>
            </div>
            <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
                    The role or project
                </label>
                <textarea
                    id="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`${fieldClass} resize-y`}
                />
            </div>
            <button
                type="submit"
                disabled={isSending}
                className="inline-flex items-center justify-center rounded-md bg-ledger px-5 py-2.5 text-[15px] font-medium text-ledger-foreground hover:brightness-110 disabled:opacity-60 transition"
            >
                {isSending ? 'Sending message' : 'Send message'}
            </button>
        </form>
    )
}
