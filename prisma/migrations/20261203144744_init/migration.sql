-- DropForeignKey
ALTER TABLE "ProductImage" DROP CONSTRAINT "ProductImage_prodcutId_fkey";

-- AddForeignKey
ALTER TABLE "ProductImage" ADD CONSTRAINT "ProductImage_prodcutId_fkey" FOREIGN KEY ("prodcutId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;
