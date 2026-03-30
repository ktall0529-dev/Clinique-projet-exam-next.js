import { getPendingAppointments } from "@/services/appointmentService";
import { confirmAppointmentAction } from "@/app/actions/confirmation";

export default async function DoctorAppointmentsPage() {
    const doctorId = 1; // ID fictif du médecin
    const pending = await getPendingAppointments(doctorId);

    return (
        <div className="p-8">
            <h1 className="text-2xl font-bold mb-6">Demandes de RDV à valider</h1>
            
            <div className="space-y-4">
                {pending.length === 0 && <p className="text-gray-500">Aucune demande en attente.</p>}
                
                {pending.map((apt) => (
                    <div key={apt.id} className="border p-4 rounded bg-white shadow-sm flex justify-between items-center">
                        <div>
                            <p className="font-bold">Patient : {apt.patient_name}</p>
                            <p className="text-sm text-gray-600">
                                Date : {new Date(apt.start_time).toLocaleString('fr-FR')}
                            </p>
                        </div>

                        <form action={confirmAppointmentAction}>
                            <input type="hidden" name="appointmentId" value={apt.id} />
                            <input type="hidden" name="patientEmail" value={apt.patient_email} />
                            <input type="hidden" name="date" value={apt.start_time} />
                            <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                                Confirmer le RDV
                            </button>
                        </form>
                    </div>
                ))}
            </div>
        </div>
    );
}