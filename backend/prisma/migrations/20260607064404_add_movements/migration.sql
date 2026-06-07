-- CreateTable
CREATE TABLE "movements" (
    "id" TEXT NOT NULL,
    "movementId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "primaryMuscle" TEXT NOT NULL,
    "secondaryMuscle" TEXT[],
    "equipment" TEXT[],
    "difficulty" TEXT NOT NULL,
    "classAffinity" TEXT[],
    "baseXp" INTEGER NOT NULL,
    "staminaCost" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "movements_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "movements_movementId_key" ON "movements"("movementId");
