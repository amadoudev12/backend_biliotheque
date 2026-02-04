/*
  Warnings:

  - Added the required column `quantite` to the `ligneCommande` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `lignecommande` ADD COLUMN `quantite` INTEGER NOT NULL;
