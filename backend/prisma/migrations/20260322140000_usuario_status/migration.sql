-- CreateEnum
CREATE TYPE "UsuarioStatus" AS ENUM ('PENDENTE', 'ATIVO', 'BLOQUEADO');

-- AlterTable
ALTER TABLE "usuarios" ADD COLUMN "status" "UsuarioStatus" NOT NULL DEFAULT 'ATIVO';
