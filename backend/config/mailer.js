import nodemailer from 'nodemailer';


const mailTransporter = nodemailer.createTransport({
    service: 'gmail',
    auth:{
        user: process.env.EMAIL,
        pass: process.env.PASSWORD
    }
})

mailTransporter.verify((err, success) => {
  if (err) {
    console.log("Mailer Error:", err);
  } else {
    console.log("Mailer Ready");
  }
});

const sendMail=async (to,otp)=>{
    const sendmail=await mailTransporter.sendMail({
        from: process.env.EMAIL,
        to,
        subject:"OTP VERIFICATION",
        text:"verify required",
        html: `
<div style="max-width:600px;margin:0 auto;padding:40px;background:#f8fafc;font-family:Arial,sans-serif;border-radius:12px;border:1px solid #e5e7eb;">
  
  <h2 style="text-align:center;color:#4f46e5;margin-bottom:10px;">
    Email Verification
  </h2>

  <p style="font-size:16px;color:#374151;line-height:1.6;">
    Hello,
  </p>

  <p style="font-size:16px;color:#374151;line-height:1.6;">
    Use the verification code below to complete your request.
  </p>

  <div style="margin:30px 0;text-align:center;">
    <span style="
      display:inline-block;
      background:#4f46e5;
      color:#ffffff;
      font-size:32px;
      font-weight:bold;
      letter-spacing:8px;
      padding:18px 35px;
      border-radius:10px;
    ">
      ${otp}
    </span>
  </div>

  <p style="font-size:15px;color:#6b7280;text-align:center;">
    This OTP is valid for <strong>10 minutes</strong>.
  </p>

  <p style="font-size:15px;color:#6b7280;text-align:center;">
    Never share this code with anyone.
  </p>

  <hr style="border:none;border-top:1px solid #e5e7eb;margin:30px 0;">

  <p style="font-size:13px;color:#9ca3af;text-align:center;">
    If you didn't request this verification, you can safely ignore this email.
  </p>

</div>
`
    })
    return sendmail;
}
export default sendMail