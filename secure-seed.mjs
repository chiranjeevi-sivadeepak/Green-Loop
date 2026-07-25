import fs from 'fs';
import path from 'path';
import https from 'https';
import mongoose from 'mongoose';

const items = [
  { 
    name: "Bulk Clean PET Bottles", category: "Plastics", weight: "250 kg", location: "Guntur Industrial Area", price: "₹4500", seller: "EcoPlastics Inc.", type: "Sell",
    prompt: "warehouse_stacked_blue_plastic_drums_HDPE_recycling_realistic",
    filename: "plastics.jpg"
  },
  { 
    name: "Mixed Office Paper", category: "Paper", weight: "120 kg", location: "Arundelpet, Guntur", price: "Free (Donation)", seller: "Tech Innovators Pvt Ltd", type: "Donate",
    prompt: "bales_of_cardboard_and_office_paper_in_recycling_facility_realistic",
    filename: "office_paper.jpg"
  },
  { 
    name: "Sorted Cardboard Boxes", category: "Paper", weight: "500 kg", location: "Brodipet, Guntur", price: "₹2500", seller: "Retail Supermarket Hub", type: "Sell",
    prompt: "neat_stacks_of_sorted_cardboard_boxes_recycling_realistic",
    filename: "cardboard.jpg"
  },
  { 
    name: "Scrap Aluminum Cans", category: "Metal", weight: "80 kg", location: "Autonagar, Guntur", price: "₹6000", seller: "Beverage Distributors", type: "Sell",
    prompt: "scrap_aluminum_cans_piled_up_recycling_warehouse_realistic",
    filename: "aluminum.jpg"
  },
  { 
    name: "Old Computer Towers & Parts", category: "E-Waste", weight: "150 kg", location: "Vidya Nagar, Guntur", price: "Free (Donation)", seller: "Local School District", type: "Donate",
    prompt: "old_computer_parts_ewaste_recycling_facility_motherboards_realistic",
    filename: "ewaste.jpg"
  },
  { 
    name: "Organic Restaurant Compost", category: "Organic", weight: "300 kg", location: "Lakshmipuram, Guntur", price: "Free (Donation)", seller: "Green Leaf Restaurant", type: "Donate",
    prompt: "rich_dark_organic_compost_soil_agriculture_close_up_realistic",
    filename: "compost.jpg"
  },
  { 
    name: "Shredded HDPE Plastic", category: "Plastics", weight: "400 kg", location: "Tenali Road, Guntur", price: "₹8000", seller: "PolyRecycle Ltd.", type: "Sell",
    prompt: "shredded_HDPE_plastics_in_industrial_bins_realistic",
    filename: "hdpe.jpg"
  },
  { 
    name: "Broken Glass Bottles", category: "Glass", weight: "200 kg", location: "Amaravathi Road, Guntur", price: "₹1000", seller: "City Bars Collective", type: "Sell",
    prompt: "sorted_crushed_glass_bottles_recycling_realistic",
    filename: "glass.jpg"
  },
  { 
    name: "Copper Wire Scrap", category: "Metal", weight: "50 kg", location: "Srinagar, Guntur", price: "₹15000", seller: "Electrical Contractors", type: "Sell",
    prompt: "thick_shiny_copper_wire_scrap_metal_realistic",
    filename: "copper.jpg"
  },
  { 
    name: "Donation of Old Textbooks", category: "Paper", weight: "30 kg", location: "Kothapet, Guntur", price: "Free (Donation)", seller: "Public Library", type: "Donate",
    prompt: "stack_of_old_textbooks_donated_library_realistic",
    filename: "textbooks.jpg"
  },
  { 
    name: "Industrial Steel Offcuts", category: "Metal", weight: "1200 kg", location: "Auto Nagar Phase 2, Guntur", price: "₹45000", seller: "Heavy Industries", type: "Sell",
    prompt: "industrial_steel_offcuts_metal_scrap_realistic",
    filename: "steel.jpg"
  },
  { 
    name: "Agricultural Biomass", category: "Organic", weight: "800 kg", location: "Mangalagiri Road, Guntur", price: "₹3000", seller: "Farmer's Co-op", type: "Sell",
    prompt: "agricultural_biomass_organic_farming_realistic",
    filename: "biomass.jpg"
  }
];

const publicItemsDir = path.join(process.cwd(), 'public', 'items');
if (!fs.existsSync(publicItemsDir)) {
  fs.mkdirSync(publicItemsDir, { recursive: true });
}

function downloadImage(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    
    // Set a 15-second timeout for the request
    const request = https.get(url, { timeout: 15000 }, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close(resolve);
        });
      } else if (response.statusCode === 301 || response.statusCode === 302) {
        // follow redirect
        downloadImage(response.headers.location, dest).then(resolve).catch(reject);
      } else {
        reject(new Error(`Status code: ${response.statusCode}`));
      }
    });

    request.on('timeout', () => {
      request.destroy();
      fs.unlink(dest, () => {});
      reject(new Error('Request timed out'));
    });

    request.on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

const URI = "mongodb+srv://deepuainampudi405_db_user:UKNSsgU9h8avp0uN@cluster0.wswhmp3.mongodb.net/greenloop?appName=Cluster0";
const MarketplaceItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  weight: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: String, required: true },
  image: { type: String, required: true },
  seller: { type: String, required: true },
  type: { type: String, enum: ['Sell', 'Donate'], required: true },
  status: { type: String, enum: ['Available', 'Unavailable'], default: 'Available' },
  createdAt: { type: Date, default: Date.now }
});

const MarketplaceItem = mongoose.models.MarketplaceItem || mongoose.model('MarketplaceItem', MarketplaceItemSchema);

async function run() {
  console.log("Starting secure download with timeouts...");
  
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const destPath = path.join(publicItemsDir, item.filename);
    
    // Skip if we already successfully downloaded this image in the previous run
    if (fs.existsSync(destPath) && fs.statSync(destPath).size > 1000) {
      console.log(`[${i+1}/12] Skipping ${item.name} - already downloaded.`);
    } else {
      const url = `https://image.pollinations.ai/prompt/${item.prompt}?width=800&height=600&nologo=true&seed=42`;
      console.log(`[${i+1}/12] Downloading image for ${item.name}...`);
      let success = false;
      let attempts = 0;
      while (!success && attempts < 4) {
        try {
          await downloadImage(url, destPath);
          success = true;
          console.log(`  -> Downloaded ${item.filename}`);
        } catch (err) {
          attempts++;
          console.log(`  -> Attempt ${attempts} failed (${err.message}), retrying in 3s...`);
          await new Promise(r => setTimeout(r, 3000));
        }
      }
    }
    
    item.image = `/items/${item.filename}`;
    delete item.prompt;
    delete item.filename;
  }

  console.log("Connecting to MongoDB...");
  await mongoose.connect(URI);
  
  console.log("Wiping old broken items...");
  await MarketplaceItem.deleteMany({});
  
  console.log("Inserting new items with local paths...");
  await MarketplaceItem.insertMany(items);
  
  console.log("Success! Disconnecting...");
  await mongoose.disconnect();
}

run().catch(console.error);
