"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [message, setMessage] = useState<string>("")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("submitting")
    setMessage("")
    const form = e.currentTarget
    const formData = new FormData(form)
    const payload = Object.fromEntries(formData.entries()) as Record<string, string>

    try {
      const subject = `Website enquiry from ${payload.name || "Prospect"}`
      const lines = [
        `Name: ${payload.name || "-"}`,
        `Email: ${payload.email || "-"}`,
        `Phone: ${payload.phone || "-"}`,
        `Company: ${payload.company || "-"}`,
        ``,
        `Message:`,
        `${payload.message || "-"}`,
      ]
      const body = encodeURIComponent(lines.join("\n"))
      const mailto = `mailto:info@epitomeminds.com?subject=${encodeURIComponent(subject)}&body=${body}`

      // Open default mail client
      window.location.href = mailto

      setStatus("success")
      setMessage("Thanks! We’ve prefilled your email to info@epitomeminds.com. Please hit send in your mail client.")
      form.reset()
    } catch (err: any) {
      setStatus("error")
      setMessage(err?.message || "Something went wrong. Please email us at info@epitomeminds.com.")
    }
  }

  return (
    <Card className="p-6 bg-card/50 border-border/50">
      <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Full Name</Label>
          <Input id="name" name="name" placeholder="Your name" required />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="you@company.com" required />
        </div>
        <div>
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" placeholder="+91 99111 56116" />
        </div>
        <div>
          <Label htmlFor="company">Company</Label>
          <Input id="company" name="company" placeholder="Organization name" />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="message">How can we help?</Label>
          <Textarea id="message" name="message" placeholder="Tell us about your requirements..." rows={5} />
        </div>
        <div className="md:col-span-2 flex items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            By submitting this form, you agree to be contacted by Epitome Minds.
          </p>
          <Button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending..." : "Send Message"}
          </Button>
        </div>
        {message && (
          <div className={`md:col-span-2 text-sm mt-1 ${status === "error" ? "text-destructive" : "text-foreground"}`}>
            {message}
          </div>
        )}
      </form>
    </Card>
  )
}
