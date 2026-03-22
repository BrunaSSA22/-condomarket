-- CreateEnum
CREATE TYPE "AnuncioTipo" AS ENUM ('VENDA', 'ALUGUEL', 'SERVICO', 'DOACAO', 'OUTRO');

-- AlterTable
ALTER TABLE "anuncios" ADD COLUMN "tipo" "AnuncioTipo";

-- CreateIndex
CREATE INDEX "anuncios_tipo_idx" ON "anuncios"("tipo");

-- CreateEnum
CREATE TYPE "UsuarioRole" AS ENUM ('MORADOR', 'ADMIN');

-- AlterTable
ALTER TABLE "usuarios" ADD COLUMN "role" "UsuarioRole" NOT NULL DEFAULT 'MORADOR';

-- AlterEnum
ALTER TYPE "AnuncioStatus" ADD VALUE 'VENDIDO';
