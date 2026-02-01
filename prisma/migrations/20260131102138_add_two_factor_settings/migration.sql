-- CreateEnum
CREATE TYPE "Channel" AS ENUM ('EMAIL', 'SMS');

-- CreateEnum
CREATE TYPE "TwoFactorContext" AS ENUM ('LOGIN', 'FORGOT_PASSWORD', 'PROFILE_UPDATE', 'PAYMENT', 'ADMIN_ACTION');

-- CreateTable
CREATE TABLE "two_factor_otps" (
    "id" TEXT NOT NULL,
    "userId" TEXT,
    "identifier" TEXT NOT NULL,
    "channel" "Channel" NOT NULL,
    "otp" TEXT NOT NULL,
    "verified" BOOLEAN NOT NULL DEFAULT false,
    "attempts" INTEGER NOT NULL DEFAULT 0,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "two_factor_otps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "two_factor_settings" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "context" "TwoFactorContext" NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "two_factor_settings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "two_factor_otps_identifier_idx" ON "two_factor_otps"("identifier");

-- CreateIndex
CREATE UNIQUE INDEX "two_factor_settings_userId_context_key" ON "two_factor_settings"("userId", "context");

-- AddForeignKey
ALTER TABLE "two_factor_otps" ADD CONSTRAINT "two_factor_otps_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "two_factor_settings" ADD CONSTRAINT "two_factor_settings_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
