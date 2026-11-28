
import Medicine from '../models/Medicine.js';
import Inventory from '../models/Inventory.js';
import Store from '../models/Store.js';
import Groq from 'groq-sdk';
import mongoose from 'mongoose';

// Escape special regex characters
const escapeRegex = (text) =>
  String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Placeholder composition
const PLACEHOLDER_COMPOSITION = 'General Composition';

// ==========================================
// ADD MASTER MEDICINE
// Only verified vendors can add/update
// ==========================================
export const addMasterMedicine = async (req, res) => {
  try {
    const {
      name,
      composition,
      uses,
      sideEffects,
      dosage,
      imageUrl,
      defaultPrice,
      manufacturer,
      manufactureDate,
      expiryDate,
      prescriptionRequired
    } = req.body;

    const store = await Store.findOne({
      vendorId: req.user._id
    });

    if (!store) {
      return res.status(404).json({
        message: 'Store not found.'
      });
    }

    if (!store.isVerified) {
      return res.status(403).json({
        message: 'Your store must be verified before adding medicines.'
      });
    }

    if (!name || !String(name).trim()) {
      return res.status(400).json({
        message: 'Medicine name is required.'
      });
    }

    let medicine = await Medicine.findOne({
      name: {
        $regex: new RegExp(
          `^${escapeRegex(name.trim())}$`,
          'i'
        )
      }
    });

    if (medicine) {
      medicine.manufacturer =
        manufacturer || medicine.manufacturer;

      medicine.manufactureDate =
        manufactureDate || medicine.manufactureDate;

      medicine.expiryDate =
        expiryDate || medicine.expiryDate;

      medicine.imageUrl =
        imageUrl || medicine.imageUrl;

      medicine.uses =
        uses || medicine.uses;

      // Never remove an existing prescription requirement
      if (prescriptionRequired === true) {
        medicine.prescriptionRequired = true;
      }

      await medicine.save();

      return res.status(200).json(medicine);
    }

    medicine = await Medicine.create({
      name: name.trim(),
      composition: composition || 'General Composition',
      uses: uses || 'Medical Use',
      sideEffects:
        sideEffects || 'Consult a doctor for side effects.',
      dosage: dosage || 'As directed by physician',
      imageUrl: imageUrl || null,
      defaultPrice: defaultPrice || 50,
      manufacturer: manufacturer || 'Generic / Unspecified',
      manufactureDate: manufactureDate || null,
      expiryDate: expiryDate || null,
      prescriptionRequired: !!prescriptionRequired
    });

    res.status(201).json(medicine);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ==========================================
// ADD / UPDATE VENDOR INVENTORY
// Only verified vendors can manage inventory
// ==========================================
export const addVendorInventory = async (req, res) => {
  try {
    const { medicineId, price, stock } = req.body;

    const store = await Store.findOne({
      vendorId: req.user._id
    });

    if (!store) {
      return res.status(404).json({
        message: 'Store not found for this vendor.'
      });
    }

    if (!store.isVerified) {
      return res.status(403).json({
        message: 'Your store must be verified before managing medicine inventory.'
      });
    }

    const priceNum = Number(price);
    const stockNum = Number(stock);

    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      return res.status(400).json({
        message: 'Price must be more than 0.'
      });
    }

    if (!Number.isInteger(stockNum) || stockNum < 0) {
      return res.status(400).json({
        message: 'Stock must be a whole number (0 or more).'
      });
    }

    if (
      !mongoose.isValidObjectId(medicineId) ||
      !(await Medicine.exists({ _id: medicineId }))
    ) {
      return res.status(404).json({
        message: 'Medicine not found.'
      });
    }

    const inventory = await Inventory.findOneAndUpdate(
      {
        storeId: store._id,
        medicineId
      },
      {
        price: priceNum,
        stock: stockNum
      },
      {
        new: true,
        upsert: true,
        runValidators: true
      }
    ).populate('medicineId');

    res.status(200).json(inventory);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ==========================================
// GET MASTER MEDICINES
// ==========================================
export const getMasterMedicines = async (req, res) => {
  try {
    const medicines = await Medicine.find({}).sort({
      name: 1
    });

    res.status(200).json(medicines);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ==========================================
// GET VENDOR INVENTORY
// ==========================================
export const getVendorInventory = async (req, res) => {
  try {
    const store = await Store.findOne({
      vendorId: req.user._id
    });

    if (!store) {
      return res.status(404).json({
        message: 'Store not found.'
      });
    }

    const inventory = await Inventory.find({
      storeId: store._id
    }).populate('medicineId');

    res.status(200).json(inventory);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ==========================================
// DELETE VENDOR INVENTORY
// ==========================================
export const deleteVendorInventory = async (req, res) => {
  try {
    const { medicineId } = req.params;

    const store = await Store.findOne({
      vendorId: req.user._id
    });

    if (!store) {
      return res.status(404).json({
        message: 'Store not found.'
      });
    }

    await Inventory.findOneAndDelete({
      storeId: store._id,
      medicineId
    });

    res.status(200).json({
      message: 'Medicine removed from inventory successfully.'
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ==========================================
// SEARCH AND COMPARE MEDICINES
// ==========================================
export const searchAndCompare = async (req, res) => {
  try {
    let { q: searchQuery, city } = req.query;

    if (!searchQuery) {
      return res.status(400).json({
        message: 'Search query is required.'
      });
    }

    searchQuery = escapeRegex(
      String(searchQuery).trim()
    );

    const exactMedicines = await Medicine.find({
      $or: [
        {
          name: {
            $regex: searchQuery,
            $options: 'i'
          }
        },
        {
          composition: {
            $regex: searchQuery,
            $options: 'i'
          }
        }
      ]
    });

    if (exactMedicines.length === 0) {
      return res.status(404).json({
        message: 'No medicines found.'
      });
    }

    const exactMedicineIds = exactMedicines.map(
      med => med._id
    );

    const compositions = exactMedicines
      .map(med => med.composition)
      .filter(
        composition =>
          composition !== PLACEHOLDER_COMPOSITION
      );

    const alternativeMedicines = await Medicine.find({
      composition: { $in: compositions },
      _id: { $nin: exactMedicineIds }
    });

    const allMedicineIds = [
      ...exactMedicineIds,
      ...alternativeMedicines.map(med => med._id)
    ];

    let inventoryResults = await Inventory.find({
      medicineId: { $in: allMedicineIds }
    })
      .populate('medicineId')
      .populate({
        path: 'storeId',
        select: 'storeName address isVerified storeType vendorId',
        populate: {
          path: 'vendorId',
          select: 'isBlocked'
        }
      });

    if (
      city &&
      city !== 'All Cities' &&
      city !== 'Select Location'
    ) {
      const cityKeyword = city
        .split(',')
        .pop()
        .trim()
        .toLowerCase()
        .replace('district', '')
        .trim();

      inventoryResults = inventoryResults.filter(inv => {
        if (!inv.storeId || !inv.storeId.address) {
          return false;
        }

        const storeAddress =
          inv.storeId.address.toLowerCase();

        return (
          storeAddress.includes(cityKeyword) ||
          inv.storeId.storeType === 'online'
        );
      });
    }

    // Cheapest price first
    inventoryResults.sort(
      (a, b) => a.price - b.price
    );

    const formatResults = (
      medicinesList,
      keepEmpty = false
    ) => {
      return medicinesList.map(med => {
        const availableStores = inventoryResults.filter(
          inv =>
            inv.medicineId &&
            inv.medicineId._id.toString() ===
              med._id.toString() &&
            inv.stock > 0 &&
            inv.storeId?.isVerified === true &&
            !inv.isBlocked &&
            !inv.storeId?.vendorId?.isBlocked
        );

        return {
          medicineInfo: med,

          cheapestPrice:
            availableStores.length > 0
              ? availableStores[0].price
              : null,

          stores: {
            local: availableStores
              .filter(
                s => s.storeId.storeType !== 'online'
              )
              .map(s => ({
                inventoryId: s._id,
                storeId: s.storeId._id,
                storeName: s.storeId.storeName,
                address: s.storeId.address,
                isVerified: s.storeId.isVerified,
                price: s.price,
                stock: s.stock
              })),

            online: availableStores
              .filter(
                s => s.storeId.storeType === 'online'
              )
              .map(s => ({
                inventoryId: s._id,
                storeId: s.storeId._id,
                storeName: s.storeId.storeName,
                address: 'Pan-India Delivery',
                isVerified: true,
                price: s.price,
                stock: s.stock
              }))
          }
        };
      }).filter(
        item =>
          keepEmpty ||
          item.stores.local.length > 0 ||
          item.stores.online.length > 0
      );
    };

    res.status(200).json({
      exactMatches: formatResults(
        exactMedicines,
        true
      ),
      alternatives: formatResults(
        alternativeMedicines
      )
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ==========================================
// GET MEDICINE SUBSTITUTES
// ==========================================
export const getSubstitutes = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(404).json({
        message: 'Medicine not found.'
      });
    }

    const med = await Medicine.findById(req.params.id);

    if (!med) {
      return res.status(404).json({
        message: 'Medicine not found.'
      });
    }

    if (
      med.composition === PLACEHOLDER_COMPOSITION
    ) {
      return res.status(200).json({
        basePrice: med.defaultPrice,
        outOfStock: false,
        substitutes: []
      });
    }

    const sameSalt = await Medicine.find({
      composition: med.composition
    });

    const ids = sameSalt.map(m => m._id);

    const rows = await Inventory.find({
      medicineId: { $in: ids },
      stock: { $gt: 0 }
    })
      .populate({
        path: 'storeId',
        select: 'storeName isVerified vendorId',
        populate: {
          path: 'vendorId',
          select: 'isBlocked'
        }
      });

    const validRows = rows.filter(
      r =>
        r.storeId &&
        r.storeId.isVerified &&
        !r.isBlocked &&
        !r.storeId.vendorId?.isBlocked
    );

    const cheapestRow = medicineId => {
      const list = validRows.filter(
        r => r.medicineId.equals(medicineId)
      );

      if (list.length === 0) {
        return null;
      }

      return list.reduce(
        (best, r) =>
          r.price < best.price ? r : best
      );
    };

    const ownRow = cheapestRow(med._id);

    const basePrice = ownRow
      ? ownRow.price
      : med.defaultPrice;

    const substitutes = [];

    for (const other of sameSalt) {
      if (other._id.equals(med._id)) {
        continue;
      }

      const row = cheapestRow(other._id);

      if (!row) {
        continue;
      }

      substitutes.push({
        medicineId: other._id,
        name: other.name,
        manufacturer: other.manufacturer,
        imageUrl: other.imageUrl,
        prescriptionRequired:
          other.prescriptionRequired,
        inventoryId: row._id,
        storeId: row.storeId._id,
        storeName: row.storeId.storeName,
        price: row.price,
        stock: row.stock,
        savings:
          basePrice > 0
            ? Math.round(
                ((basePrice - row.price) / basePrice) *
                  100
              )
            : 0
      });
    }

    substitutes.sort(
      (a, b) => a.price - b.price
    );

    res.status(200).json({
      basePrice,
      outOfStock: !ownRow,
      substitutes
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ==========================================
// GET NEARBY STORES
// ==========================================
export const getNearbyStores = async (req, res) => {
  try {
    const { city } = req.query;

    let stores = await Store.find({
      isVerified: true,
      storeType: 'offline'
    }).populate(
      'vendorId',
      'name email phone isBlocked'
    );

    if (
      city &&
      city !== 'All Cities' &&
      city !== 'Select Location'
    ) {
      const cityKeyword = city
        .split(',')
        .pop()
        .trim()
        .toLowerCase()
        .replace('district', '')
        .trim();

      stores = stores.filter(
        store =>
          store.address
            .toLowerCase()
            .includes(cityKeyword)
      );
    }

    res.status(200).json(
      stores.filter(
        store => !store.vendorId?.isBlocked
      )
    );

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ==========================================
// MEDICINE SUGGESTIONS
// ==========================================
export const getSuggestions = async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.length < 2) {
      return res.status(200).json([]);
    }

    const safeQ = escapeRegex(q);

    const suggestions = await Medicine.find({
      $or: [
        {
          name: {
            $regex: safeQ,
            $options: 'i'
          }
        },
        {
          composition: {
            $regex: safeQ,
            $options: 'i'
          }
        }
      ]
    })
      .select('name composition')
      .limit(6);

    res.status(200).json(suggestions);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ==========================================
// TRANSLATE TEXTS
// ==========================================
export const translateTexts = async (req, res) => {
  try {
    const { texts } = req.body;

    if (
      !Array.isArray(texts) ||
      texts.length === 0
    ) {
      return res.status(400).json({
        message: 'texts array is required.'
      });
    }

    if (texts.length > 100) {
      return res.status(400).json({
        message: 'Too many texts in one request (max 100).'
      });
    }

    if (
      texts.some(
        t =>
          typeof t !== 'string' ||
          t.length > 1000
      )
    ) {
      return res.status(400).json({
        message: 'Each text must be a string of at most 1000 characters.'
      });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(200).json({
        translations: texts
      });
    }

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY
    });

    const prompt = `Translate each of the following medical/pharmacy related phrases into simple, natural Hindi (Devanagari script). Keep medicine brand names in Roman script if there's no common Hindi equivalent, but translate generic descriptive text fully.
Return ONLY a raw JSON array of strings, in the exact same order as input, same length as input. No markdown, no explanation.

Input: ${JSON.stringify(texts)}`;

    const chatCompletion =
      await groq.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: prompt
          }
        ],
        model: 'openai/gpt-oss-120b',
        temperature: 0.1
      });

    const aiResponse =
      chatCompletion.choices[0]?.message?.content || '';

    const jsonMatch = aiResponse.match(
      /\[[\s\S]*\]/
    );

    if (!jsonMatch) {
      return res.status(200).json({
        translations: texts
      });
    }

    const translations = JSON.parse(
      jsonMatch[0]
    );

    if (
      !Array.isArray(translations) ||
      translations.length !== texts.length ||
      translations.some(t => typeof t !== 'string')
    ) {
      return res.status(200).json({
        translations: texts
      });
    }

    res.status(200).json({
      translations
    });

  } catch (error) {
    console.error(
      'Translation error:',
      error.message
    );

    res.status(200).json({
      translations: req.body.texts || []
    });
  }
};
