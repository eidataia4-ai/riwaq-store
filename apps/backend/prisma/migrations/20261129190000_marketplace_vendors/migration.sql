-- Multi-vendor marketplace. New sellers are active immediately; products publish on creation.
CREATE TYPE "VendorStatus" AS ENUM ('ACTIVE', 'SUSPENDED');

CREATE TABLE "Vendor" (
  "id" TEXT NOT NULL,
  "name" TEXT NOT NULL,
  "slug" TEXT NOT NULL,
  "email" TEXT NOT NULL,
  "phone" TEXT,
  "apiKeyHash" TEXT NOT NULL,
  "status" "VendorStatus" NOT NULL DEFAULT 'ACTIVE',
  "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP(3) NOT NULL,
  CONSTRAINT "Vendor_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "Vendor_slug_key" ON "Vendor"("slug");
CREATE UNIQUE INDEX "Vendor_email_key" ON "Vendor"("email");

ALTER TABLE "Product" ADD COLUMN "vendorId" TEXT;
ALTER TABLE "Product" ADD CONSTRAINT "Product_vendorId_fkey"
  FOREIGN KEY ("vendorId") REFERENCES "Vendor"("id") ON DELETE SET NULL ON UPDATE CASCADE;
CREATE INDEX "Product_vendorId_idx" ON "Product"("vendorId");
