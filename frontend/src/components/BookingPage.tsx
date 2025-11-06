import { useState } from 'react';
import { motion } from 'motion/react';
import PageLayout from './PageLayout';
import { Calendar as CalendarIcon, Clock, User, Scissors, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { toast } from 'sonner@2.0.3';

const services = [
  { id: 'classic', name: 'Classic Cut', price: '$45', duration: '45 min' },
  { id: 'fade', name: 'Fade & Taper', price: '$55', duration: '60 min' },
  { id: 'beard', name: 'Beard Trim', price: '$30', duration: '30 min' },
  { id: 'combo', name: 'Cut & Beard Combo', price: '$70', duration: '75 min' },
  { id: 'deluxe', name: 'Deluxe Package', price: '$95', duration: '90 min' },
];

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM',
  '5:00 PM', '6:00 PM', '7:00 PM',
];

const barbers = [
  { id: 'john', name: 'John Martinez', specialty: 'Fades & Modern Styles' },
  { id: 'marcus', name: 'Marcus Chen', specialty: 'Classic Cuts' },
  { id: 'david', name: 'David Williams', specialty: 'Beard Specialist' },
  { id: 'alex', name: 'Alex Rodriguez', specialty: 'All Styles' },
];

export default function BookingPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedService, setSelectedService] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [selectedBarber, setSelectedBarber] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedTime || !selectedBarber || !name || !phone) {
      toast.error('Please fill in all fields');
      return;
    }
    setIsSubmitted(true);
    toast.success('Appointment booked successfully!');
  };

  if (isSubmitted) {
    return (
      <PageLayout title="Appointment Confirmed" icon="✅">
        <motion.div
          className="max-w-2xl mx-auto"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-12 text-center backdrop-blur-md">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
            >
              <CheckCircle className="w-24 h-24 mx-auto text-amber-500 mb-6" />
            </motion.div>
            
            <h2 className="text-amber-500 mb-4">Booking Confirmed!</h2>
            <p className="text-gray-300 mb-8">
              We've sent a confirmation to your phone. See you soon!
            </p>

            <div className="space-y-4 text-left bg-black/40 rounded-lg p-6 mb-8">
              <div className="flex justify-between border-b border-amber-500/20 pb-3">
                <span className="text-gray-400">Service:</span>
                <span className="text-amber-500">
                  {services.find(s => s.id === selectedService)?.name}
                </span>
              </div>
              <div className="flex justify-between border-b border-amber-500/20 pb-3">
                <span className="text-gray-400">Barber:</span>
                <span className="text-amber-500">
                  {barbers.find(b => b.id === selectedBarber)?.name}
                </span>
              </div>
              <div className="flex justify-between border-b border-amber-500/20 pb-3">
                <span className="text-gray-400">Date:</span>
                <span className="text-amber-500">{date?.toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Time:</span>
                <span className="text-amber-500">{selectedTime}</span>
              </div>
            </div>

            <Button
              onClick={() => setIsSubmitted(false)}
              className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black"
            >
              Book Another Appointment
            </Button>
          </Card>
        </motion.div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Book Your Appointment" icon="🪑">
      <form onSubmit={handleSubmit} className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Services & Details */}
          <motion.div
            className="space-y-6"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {/* Services */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <Scissors className="w-5 h-5 text-amber-500" />
                <h3 className="text-amber-500">Select Service</h3>
              </div>
              <div className="space-y-3">
                {services.map((service) => (
                  <motion.div
                    key={service.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-all ${
                      selectedService === service.id
                        ? 'border-amber-500 bg-amber-500/10'
                        : 'border-amber-500/20 hover:border-amber-500/50 bg-black/20'
                    }`}
                    onClick={() => setSelectedService(service.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-white">{service.name}</p>
                        <p className="text-gray-400 text-sm">{service.duration}</p>
                      </div>
                      <p className="text-amber-500">{service.price}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Personal Info */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <User className="w-5 h-5 text-amber-500" />
                <h3 className="text-amber-500">Your Information</h3>
              </div>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-gray-300">Full Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-black/40 border-amber-500/30 text-white focus:border-amber-500 mt-1"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-gray-300">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="bg-black/40 border-amber-500/30 text-white focus:border-amber-500 mt-1"
                    placeholder="(555) 123-4567"
                  />
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right Column - Date & Time */}
          <motion.div
            className="space-y-6"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            {/* Barber Selection */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <User className="w-5 h-5 text-amber-500" />
                <h3 className="text-amber-500">Choose Your Barber</h3>
              </div>
              <Select value={selectedBarber} onValueChange={setSelectedBarber}>
                <SelectTrigger className="bg-black/40 border-amber-500/30 text-white">
                  <SelectValue placeholder="Select a barber" />
                </SelectTrigger>
                <SelectContent className="bg-zinc-900 border-amber-500/30">
                  {barbers.map((barber) => (
                    <SelectItem key={barber.id} value={barber.id} className="text-white hover:bg-amber-500/20">
                      <div>
                        <p>{barber.name}</p>
                        <p className="text-gray-400 text-sm">{barber.specialty}</p>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Card>

            {/* Calendar */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <CalendarIcon className="w-5 h-5 text-amber-500" />
                <h3 className="text-amber-500">Select Date</h3>
              </div>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-lg border-0"
                classNames={{
                  months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
                  month: "space-y-4",
                  caption: "flex justify-center pt-1 relative items-center text-amber-500",
                  caption_label: "text-sm",
                  nav: "space-x-1 flex items-center",
                  nav_button: "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100 text-amber-500",
                  table: "w-full border-collapse space-y-1",
                  head_row: "flex",
                  head_cell: "text-amber-500/60 rounded-md w-9 text-xs",
                  row: "flex w-full mt-2",
                  cell: "text-center text-sm p-0 relative [&:has([aria-selected])]:bg-amber-500/20 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20",
                  day: "h-9 w-9 p-0 font-normal aria-selected:opacity-100 hover:bg-amber-500/20 rounded-md text-white",
                  day_selected: "bg-amber-500 text-black hover:bg-amber-600",
                  day_today: "bg-zinc-800 text-amber-500",
                  day_outside: "text-gray-600 opacity-50",
                  day_disabled: "text-gray-600 opacity-50",
                }}
              />
            </Card>

            {/* Time Slots */}
            <Card className="bg-gradient-to-br from-zinc-900/90 to-black/90 border-amber-500/30 p-6 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-amber-500" />
                <h3 className="text-amber-500">Select Time</h3>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <motion.button
                    key={time}
                    type="button"
                    className={`py-2 px-3 rounded-lg text-sm transition-all ${
                      selectedTime === time
                        ? 'bg-amber-500 text-black'
                        : 'bg-black/40 text-white border border-amber-500/30 hover:border-amber-500/50'
                    }`}
                    onClick={() => setSelectedTime(time)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {time}
                  </motion.button>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Submit Button */}
        <motion.div
          className="mt-8 text-center"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            type="submit"
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black px-12 py-6 text-lg shadow-lg shadow-amber-500/50"
          >
            Confirm Appointment
          </Button>
        </motion.div>
      </form>
    </PageLayout>
  );
}
