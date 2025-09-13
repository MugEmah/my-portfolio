javascript
// Simple contact endpoint. Configure SMTP via env vars if you want real emails.
import nodemailer from 'nodemailer'

export default async function handler(req, res){
  if(req.method !== 'POST') return res.status(405).end()

  const { name, email, message } = req.body

  // Basic validation
  if(!name || !email || !message) return res.status(400).json({error:'Missing fields'})

  // If SMTP env provided, send an email
  if(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS){
    try{
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: false,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        }
      })

      await transporter.sendMail({
        from: `Portfolio <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_TO || process.env.SMTP_USER,
        subject: `Portfolio contact from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`
      })

      return res.status(200).json({ok:true})
    }catch(err){
      console.error(err)
      return res.status(500).json({error:'Failed to send email'})
    }
  }

  // If no SMTP configured, just log and pretend success (for local dev)
  console.log('Contact form submitted:', { name, email, message })
  return res.status(200).json({ok:true})
}
