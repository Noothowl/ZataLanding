/*
  Warnings:

  - You are about to drop the column `bgHover` on the `Product` table. All the data in the column will be lost.
  - You are about to drop the column `colorHover` on the `Product` table. All the data in the column will be lost.
  - You are about to alter the column `summary` on the `Product` table. The data in that column could be lost. The data in that column will be cast from `Text` to `VarChar(150)`.
  - Added the required column `detailedDescription` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shortDescription` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `slogan` to the `Product` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Product` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Product" DROP COLUMN "bgHover",
DROP COLUMN "colorHover",
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "ctaText" VARCHAR(50) NOT NULL DEFAULT 'Cotizar Sistema',
ADD COLUMN     "detailedDescription" TEXT NOT NULL,
ADD COLUMN     "features" TEXT[],
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "shortDescription" TEXT NOT NULL,
ADD COLUMN     "slogan" VARCHAR(100) NOT NULL,
ADD COLUMN     "themeColor" VARCHAR(20) NOT NULL DEFAULT 'green',
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL,
ALTER COLUMN "summary" SET DATA TYPE VARCHAR(150);
