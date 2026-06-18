import { useState } from "react";
import { useBooking } from "@/context/BookingContext";
import { useToast } from "@/hooks/use-toast";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CalendarDays, Clock, CheckCircle2 } from "lucide-react";

const services = [
  "Teeth Cleaning",
  "Teeth Whitening",
  "Dental Checkup",
  "Tooth Extraction",
  "Invisalign Consultation",
  "General Dentistry",
  "Preventive Care",
  "Emergency Dental Care",
];

const timeSlots = [
  "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
  "11:00 AM", "11:30 AM", "12:00 PM",
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM",
];

export default function BookingModal() {
  const { isOpen, closeModal } = useBooking();
  const { toast } = useToast();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [service, setService] = useState("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function handleClose() {
    closeModal();
    setTimeout(() => {
      setStep(1);
      setService("");
      setDate(undefined);
      setTime("");
      setName("");
      setPhone("");
    }, 300);
  }

  function handleSubmit() {
    if (!name.trim() || !phone.trim()) return;
    toast({
      title: "Appointment Requested!",
      description: `We'll confirm your ${service} on ${date?.toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric" })} at ${time}.`,
    });
    handleClose();
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => { if (!open) handleClose(); }}>
      <DialogContent className="sm:max-w-lg p-0 overflow-hidden rounded-2xl">
        {/* Header */}
        <div className="bg-[hsl(220,40%,13%)] px-6 py-5">
          <DialogHeader>
            <DialogTitle className="text-white text-xl font-bold flex items-center gap-2">
              <CalendarDays className="w-5 h-5 text-white/70" />
              Book an Appointment
            </DialogTitle>
            <DialogDescription className="text-white/60 text-sm mt-1">
              Kennedy Dental Care — Brampton, ON
            </DialogDescription>
          </DialogHeader>

          {/* Step indicators */}
          <div className="flex items-center gap-2 mt-5">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step === s
                      ? "bg-primary text-white scale-110"
                      : step > s
                      ? "bg-white/20 text-white"
                      : "bg-white/10 text-white/40"
                  }`}
                >
                  {step > s ? <CheckCircle2 className="w-4 h-4" /> : s}
                </div>
                {s < 3 && <div className={`h-px flex-1 w-10 transition-all ${step > s ? "bg-white/40" : "bg-white/10"}`} />}
              </div>
            ))}
            <span className="ml-2 text-white/50 text-xs">
              {step === 1 ? "Select service" : step === 2 ? "Pick date & time" : "Your details"}
            </span>
          </div>
        </div>

        <div className="px-6 py-5">
          {/* Step 1 — Service */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-sm font-medium text-foreground">Which service do you need?</p>
              <div className="grid grid-cols-2 gap-2">
                {services.map((s) => (
                  <button
                    key={s}
                    data-testid={`service-${s.replace(/\s+/g, "-").toLowerCase()}`}
                    onClick={() => setService(s)}
                    className={`text-left text-sm px-3 py-2.5 rounded-xl border transition-all ${
                      service === s
                        ? "border-primary bg-primary/10 text-primary font-semibold"
                        : "border-border hover:border-primary/40 hover:bg-muted text-foreground"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              <Button
                className="w-full mt-2 font-semibold"
                disabled={!service}
                onClick={() => setStep(2)}
                data-testid="button-next-step1"
              >
                Continue
              </Button>
            </div>
          )}

          {/* Step 2 — Date & Time */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  disabled={(d) => d < today || d.getDay() === 0}
                  className="rounded-xl border border-border p-0"
                />
              </div>

              {date && (
                <div>
                  <p className="text-sm font-medium text-foreground mb-2 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-primary" /> Available times
                  </p>
                  <div className="grid grid-cols-4 gap-1.5">
                    {timeSlots.map((t) => (
                      <button
                        key={t}
                        data-testid={`timeslot-${t.replace(/\s|:/g, "-")}`}
                        onClick={() => setTime(t)}
                        className={`text-xs py-2 rounded-lg border font-medium transition-all ${
                          time === t
                            ? "bg-primary text-white border-primary"
                            : "border-border hover:border-primary/50 hover:bg-muted text-foreground"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-1">
                <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                <Button
                  className="flex-1 font-semibold"
                  disabled={!date || !time}
                  onClick={() => setStep(3)}
                  data-testid="button-next-step2"
                >
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 3 — Contact details */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="bg-muted/60 rounded-xl p-4 text-sm space-y-1">
                <p className="font-semibold text-foreground">{service}</p>
                <p className="text-muted-foreground">
                  {date?.toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric" })} at {time}
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <Label htmlFor="booking-name">Full Name</Label>
                  <Input
                    id="booking-name"
                    data-testid="input-booking-name"
                    placeholder="Jane Smith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="booking-phone">Phone Number</Label>
                  <Input
                    id="booking-phone"
                    data-testid="input-booking-phone"
                    placeholder="(905) 123-4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-1">
                <Button variant="outline" className="flex-1" onClick={() => setStep(2)}>Back</Button>
                <Button
                  className="flex-1 font-semibold"
                  disabled={!name.trim() || !phone.trim()}
                  onClick={handleSubmit}
                  data-testid="button-confirm-booking"
                >
                  Confirm Booking
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
