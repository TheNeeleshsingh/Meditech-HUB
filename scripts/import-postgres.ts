import fs from 'fs';
import path from 'path';
import { prisma } from '../src/lib/prisma';

export async function importToPostgres(backupFilePath?: string) {
  const targetFile = backupFilePath || path.resolve(process.cwd(), 'backups', 'backup_sqlite_data.json');
  if (!fs.existsSync(targetFile)) {
    throw new Error(`Backup file not found at: ${targetFile}`);
  }

  console.log(`[Import] Reading backup data from: ${targetFile}`);
  const rawData = fs.readFileSync(targetFile, 'utf-8');
  const backupPayload = JSON.parse(rawData);
  const data = backupPayload.data || {};

  const summary = {
    usersImported: 0,
    productsImported: 0,
    inquiriesImported: 0,
    savedProductsImported: 0,
    resetTokensImported: 0,
    newslettersImported: 0,
  };

  try {
    // 1. Import Users
    const users = data.User || [];
    console.log(`[Import] Importing ${users.length} Users...`);
    for (const u of users) {
      await prisma.user.upsert({
        where: { id: u.id },
        update: {
          name: u.name,
          email: u.email,
          password: u.password,
          role: u.role || 'USER',
          hospital: u.hospital || null,
          phone: u.phone || null,
          createdAt: u.createdAt ? new Date(u.createdAt) : new Date(),
          updatedAt: u.updatedAt ? new Date(u.updatedAt) : new Date()
        },
        create: {
          id: u.id,
          name: u.name,
          email: u.email,
          password: u.password,
          role: u.role || 'USER',
          hospital: u.hospital || null,
          phone: u.phone || null,
          createdAt: u.createdAt ? new Date(u.createdAt) : new Date(),
          updatedAt: u.updatedAt ? new Date(u.updatedAt) : new Date()
        }
      });
      summary.usersImported++;
    }

    // 2. Import Products
    const products = data.Product || [];
    console.log(`[Import] Importing ${products.length} Products...`);
    for (const p of products) {
      await prisma.product.upsert({
        where: { id: p.id },
        update: {
          name: p.name,
          category: p.category,
          subcategory: p.subcategory || '',
          brand: p.brand || 'Generic',
          modelInfo: p.modelInfo || '',
          modelNumber: p.modelNumber || '',
          shortDescription: p.shortDescription || '',
          fullDescription: p.fullDescription || '',
          specifications: p.specifications || '[]',
          usageExplanation: p.usageExplanation || '',
          features: p.features || '[]',
          gallery: p.gallery || '[]',
          imageUrl: p.imageUrl,
          brochureUrl: p.brochureUrl || '',
          availability: p.availability || 'IN_STOCK',
          minPrice: p.minPrice !== null && p.minPrice !== undefined ? Number(p.minPrice) : null,
          maxPrice: p.maxPrice !== null && p.maxPrice !== undefined ? Number(p.maxPrice) : null,
          priceDisplay: p.priceDisplay || '',
          moq: p.moq || '1 Unit',
          leadTime: p.leadTime || '5–10 Days',
          warranty: p.warranty || '1 Year',
          supplierName: p.supplierName || 'Verified Meditech Supplier',
          isVerified: Boolean(p.isVerified),
          certifications: p.certifications || '[]',
          createdAt: p.createdAt ? new Date(p.createdAt) : new Date(),
          updatedAt: p.updatedAt ? new Date(p.updatedAt) : new Date()
        },
        create: {
          id: p.id,
          name: p.name,
          category: p.category,
          subcategory: p.subcategory || '',
          brand: p.brand || 'Generic',
          modelInfo: p.modelInfo || '',
          modelNumber: p.modelNumber || '',
          shortDescription: p.shortDescription || '',
          fullDescription: p.fullDescription || '',
          specifications: p.specifications || '[]',
          usageExplanation: p.usageExplanation || '',
          features: p.features || '[]',
          gallery: p.gallery || '[]',
          imageUrl: p.imageUrl,
          brochureUrl: p.brochureUrl || '',
          availability: p.availability || 'IN_STOCK',
          minPrice: p.minPrice !== null && p.minPrice !== undefined ? Number(p.minPrice) : null,
          maxPrice: p.maxPrice !== null && p.maxPrice !== undefined ? Number(p.maxPrice) : null,
          priceDisplay: p.priceDisplay || '',
          moq: p.moq || '1 Unit',
          leadTime: p.leadTime || '5–10 Days',
          warranty: p.warranty || '1 Year',
          supplierName: p.supplierName || 'Verified Meditech Supplier',
          isVerified: Boolean(p.isVerified),
          certifications: p.certifications || '[]',
          createdAt: p.createdAt ? new Date(p.createdAt) : new Date(),
          updatedAt: p.updatedAt ? new Date(p.updatedAt) : new Date()
        }
      });
      summary.productsImported++;
    }

    // 3. Import Inquiries
    const inquiries = data.Inquiry || [];
    console.log(`[Import] Importing ${inquiries.length} Inquiries...`);
    for (const inq of inquiries) {
      await prisma.inquiry.upsert({
        where: { id: inq.id },
        update: {
          customerName: inq.customerName,
          email: inq.email,
          phone: inq.phone,
          hospital: inq.hospital || null,
          message: inq.message,
          productId: inq.productId || null,
          inquiryType: inq.inquiryType || 'GENERAL',
          status: inq.status || 'PENDING',
          userId: inq.userId || null,
          quantity: inq.quantity ? Number(inq.quantity) : 1,
          location: inq.location || null,
          procurementTimeline: inq.procurementTimeline || null,
          budget: inq.budget || null,
          itemsJson: inq.itemsJson || '[]',
          createdAt: inq.createdAt ? new Date(inq.createdAt) : new Date()
        },
        create: {
          id: inq.id,
          customerName: inq.customerName,
          email: inq.email,
          phone: inq.phone,
          hospital: inq.hospital || null,
          message: inq.message,
          productId: inq.productId || null,
          inquiryType: inq.inquiryType || 'GENERAL',
          status: inq.status || 'PENDING',
          userId: inq.userId || null,
          quantity: inq.quantity ? Number(inq.quantity) : 1,
          location: inq.location || null,
          procurementTimeline: inq.procurementTimeline || null,
          budget: inq.budget || null,
          itemsJson: inq.itemsJson || '[]',
          createdAt: inq.createdAt ? new Date(inq.createdAt) : new Date()
        }
      });
      summary.inquiriesImported++;
    }

    // 4. Import SavedProducts
    const savedProducts = data.SavedProduct || [];
    console.log(`[Import] Importing ${savedProducts.length} Saved Products...`);
    for (const sp of savedProducts) {
      await prisma.savedProduct.upsert({
        where: {
          userId_productId: {
            userId: sp.userId,
            productId: sp.productId
          }
        },
        update: {
          createdAt: sp.createdAt ? new Date(sp.createdAt) : new Date()
        },
        create: {
          id: sp.id,
          userId: sp.userId,
          productId: sp.productId,
          createdAt: sp.createdAt ? new Date(sp.createdAt) : new Date()
        }
      });
      summary.savedProductsImported++;
    }

    // 5. Import PasswordResetTokens
    const tokens = data.PasswordResetToken || [];
    for (const tok of tokens) {
      await prisma.passwordResetToken.upsert({
        where: { id: tok.id },
        update: {
          token: tok.token,
          userId: tok.userId,
          expiresAt: new Date(tok.expiresAt),
          createdAt: tok.createdAt ? new Date(tok.createdAt) : new Date()
        },
        create: {
          id: tok.id,
          token: tok.token,
          userId: tok.userId,
          expiresAt: new Date(tok.expiresAt),
          createdAt: tok.createdAt ? new Date(tok.createdAt) : new Date()
        }
      });
      summary.resetTokensImported++;
    }

    // 6. Import Newsletters
    const newsletters = data.Newsletter || [];
    for (const n of newsletters) {
      await prisma.newsletter.upsert({
        where: { email: n.email },
        update: {
          active: Boolean(n.active),
          createdAt: n.createdAt ? new Date(n.createdAt) : new Date()
        },
        create: {
          id: n.id,
          email: n.email,
          active: Boolean(n.active),
          createdAt: n.createdAt ? new Date(n.createdAt) : new Date()
        }
      });
      summary.newslettersImported++;
    }

    console.log(`[Import] High-fidelity import completed successfully! Summary:`, JSON.stringify(summary, null, 2));
    return summary;
  } catch (err: any) {
    console.error(`[Import Error] Failed to import data:`, err);
    throw err;
  }
}

if (require.main === module) {
  importToPostgres()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
