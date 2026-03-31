-- CreateTable
CREATE TABLE "QuoteRequest" (
    "id_quote" SERIAL NOT NULL,
    "productName" VARCHAR(150) NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "organization" VARCHAR(100) NOT NULL,
    "email" VARCHAR(150) NOT NULL,
    "phone" VARCHAR(50),
    "message" TEXT NOT NULL,
    "status" VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "QuoteRequest_pkey" PRIMARY KEY ("id_quote")
);
