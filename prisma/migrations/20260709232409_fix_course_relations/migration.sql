/*
  Warnings:

  - You are about to drop the column `sessionId` on the `Course` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Session` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "Course" DROP CONSTRAINT "Course_sessionId_fkey";

-- AlterTable
ALTER TABLE "Course" DROP COLUMN "sessionId";

-- AlterTable
ALTER TABLE "Session" DROP COLUMN "createdAt";
