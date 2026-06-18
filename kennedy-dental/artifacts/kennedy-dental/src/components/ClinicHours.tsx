import { motion } from "framer-motion";
import { CalendarDays, Phone, Clock, AlertCircle } from "lucide-react";
import { useBooking } from "@/context/BookingContext";

const hours = [
  { day: "Monday",    time: "9:00 AM – 6:00 PM" },
  { day: "Tuesday",   time: "9:00 AM – 6:00 PM" },
  { day: "Wednesday", time: "9:00 AM – 6:00 PM" },
  { day: "Thursday",  time: "9:00 AM – 7:00 PM" },
  { day: "Friday",    time: "9:00 AM – 5:00 PM" },
  { day: "Saturday",  time: "10:00 AM – 3:00 PM" },
  { day: "Sunday",    time: null },
];

const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const todayName = dayNames[new Date().getDay()];

export default function ClinicHours() {
  const { openModal } = useBooking();
  return (
    <section id="hours" className="py-20 md:py-32 bg-muted/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-3">
              Clinic Hours
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-5">
              When Can We See You?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              We offer flexible hours throughout the week so you can book an
              appointment that fits your schedule — including Saturdays.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={openModal}
                data-testid="button-book-hours"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-md hover:bg-primary/90 transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              >
                <CalendarDays className="w-4 h-4" />
                Book Appointment
              </button>
              <a
                href="tel:+19058463999"
                data-testid="button-call-hours"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-foreground hover:bg-muted transition-all duration-200"
              >
                <Phone className="w-4 h-4" />
                +1 905-846-3999
              </a>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-5 py-4">
              <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-foreground">Dental Emergency?</p>
                <p className="text-sm text-muted-foreground mt-0.5">
                  Call us directly — we do our best to accommodate same-day emergency appointments.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right — Office Hours card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl overflow-hidden shadow-2xl"
          >
            {/* Card header */}
            <div className="flex items-center gap-3 bg-[hsl(220,40%,13%)] px-6 py-4">
              <Clock className="w-5 h-5 text-white/80" />
              <span className="text-white font-semibold text-base">Office Hours</span>
            </div>

            {/* Hours rows */}
            <div className="bg-white divide-y divide-border">
              {hours.map((row, i) => {
                const isToday = row.day === todayName;
                return (
                  <motion.div
                    key={row.day}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                    className={`flex items-center justify-between px-6 py-4 relative ${
                      isToday ? "bg-accent/40" : ""
                    }`}
                  >
                    {/* Today indicator bar */}
                    {isToday && (
                      <span className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r" />
                    )}

                    <div className="flex items-center gap-3">
                      <span
                        className={`text-sm font-medium ${
                          isToday ? "text-primary" : "text-foreground"
                        }`}
                      >
                        {row.day}
                      </span>
                      {isToday && (
                        <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary-foreground">
                          Today
                        </span>
                      )}
                    </div>

                    <span
                      className={`text-sm ${
                        row.time
                          ? isToday
                            ? "font-semibold text-primary"
                            : "text-foreground"
                          : "italic text-muted-foreground"
                      }`}
                    >
                      {row.time ?? "Closed"}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
