/*
  Warnings:

  - You are about to drop the column `fullusername` on the `User` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "User_fullusername_key";

-- AlterTable
ALTER TABLE "User" DROP COLUMN "fullusername";
