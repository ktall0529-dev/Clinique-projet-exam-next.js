// lib/notifications.js
export async function sendAppointmentNotification(patientEmail, doctorName, date) {
    console.log(`Notification envoyée à ${patientEmail} : Votre RDV avec Dr. ${doctorName} le ${date} est confirmé !`);
    // Ici, vous intégreriez Nodemailer ou Resend
}