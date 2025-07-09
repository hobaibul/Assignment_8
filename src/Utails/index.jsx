import toast from "react-hot-toast";

export const getAppointment = () =>{
    const Booking = localStorage.getItem('Booking');
    if(Booking){
        return JSON.parse(Booking);
    }else{
        return [];
    }
}


export const addAppointment = doctor =>{
    const Booking = getAppointment();
    const isExist = Booking.find(b=>b.id === doctor.id);
    if(isExist){
        toast.error("Already Booking Now");
    }else{
        Booking.push(doctor)
        toast.success("Appointment Successfully");
    }  
    localStorage.setItem('Booking', JSON.stringify(Booking))
    
}


export const removeAppointment = id =>{
    const Booking = getAppointment();
    const remainingAppointment= Booking.filter(doctor => doctor.id !== id);
    localStorage.setItem('Booking', JSON.stringify(remainingAppointment));
    toast.error("Appointment Canceled");
}