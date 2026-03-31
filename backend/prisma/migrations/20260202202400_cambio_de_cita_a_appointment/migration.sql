/*
  Warnings:

  - You are about to drop the column `cita_id` on the `Message` table. All the data in the column will be lost.
  - You are about to drop the `Cita` table. If the table is not empty, all the data it contains will be lost.
  - Added the required column `appointment_id` to the `Message` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "Cita" DROP CONSTRAINT "Cita_user_id_fkey";

-- DropForeignKey
ALTER TABLE "Message" DROP CONSTRAINT "Message_cita_id_fkey";

-- AlterTable
ALTER TABLE "Message" DROP COLUMN "cita_id",
ADD COLUMN     "appointment_id" INTEGER NOT NULL;

-- DropTable
DROP TABLE "Cita";

-- CreateTable
CREATE TABLE "Appointment" (
    "id_appointment" SERIAL NOT NULL,
    "date" TIMESTAMPTZ(6) NOT NULL,
    "status" "AppointmentStatus" NOT NULL DEFAULT 'PENDIENTE',
    "user_id" INTEGER NOT NULL,
    "createdAt" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(6) NOT NULL,

    CONSTRAINT "Appointment_pkey" PRIMARY KEY ("id_appointment")
);

-- AddForeignKey
ALTER TABLE "Appointment" ADD CONSTRAINT "Appointment_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "User"("id_user") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Message" ADD CONSTRAINT "Message_appointment_id_fkey" FOREIGN KEY ("appointment_id") REFERENCES "Appointment"("id_appointment") ON DELETE RESTRICT ON UPDATE CASCADE;
