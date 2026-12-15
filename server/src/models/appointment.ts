import {
  Schema,
  model,
  type InferSchemaType,
  type HydratedDocument,
} from "mongoose";

export const APPOINTMENT_STATUS = [
  "pending",
  "confirmed",
  "rejected",
  "cancelled",
  "completed",
] as const;

const ACTIVE_STATUSES: readonly string[] = ["pending", "confirmed"];

const appointmentSchema = new Schema(
  {
    patient: { type: Schema.Types.ObjectId, ref: "User", required: true },
    doctor: { type: Schema.Types.ObjectId, ref: "Doctor", required: true },
    start: { type: Date, required: true },
    end: {
      type: Date,
      required: true,
      validate: {
        validator: function (this: { start: Date }, v: Date) {
          return v > this.start;
        },
        message: "end must be after start",
      },
    },
    status: { type: String, enum: APPOINTMENT_STATUS, default: "pending" },
    notes: { type: String, trim: true, maxlength: 500 },
    // true فقط لـ pending/confirmed: الحجز اللي بيحجز الوقت فعلاً
    active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

// الحالة النشطة بتتحسب من الـ status دايماً، فمتتناقضش
appointmentSchema.pre("validate", function () {
  this.active = ACTIVE_STATUSES.includes(this.status);
});

// يمنع حجزين نشطين لنفس الدكتور في نفس الوقت
appointmentSchema.index(
  { doctor: 1, start: 1 },
  { unique: true, partialFilterExpression: { active: true } },
);
appointmentSchema.index({ patient: 1, start: -1 });
appointmentSchema.index({ doctor: 1, start: 1, status: 1 });

export type AppointmentData = InferSchemaType<typeof appointmentSchema>;
export type AppointmentDoc = HydratedDocument<AppointmentData>;

export default model("Appointment", appointmentSchema);
