import { useState, useMemo } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const PROPERTIES = [
  { id:1,  name:"Skyline Heights — Tower B",      location:"Sector 54, Gurugram",    city:"Gurugram",   price:14500, priceLabel:"₹1.45 Cr", type:"For Sale",    beds:3, baths:2, area:1640, badge:"sale",
    img:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1560185007-cde436f6a4d0?w=400&q=80",
    desc:"Stunning 3 BHK with panoramic golf course views. German modular kitchen, imported marble flooring, and a private balcony. Gated community with clubhouse, pool, and 24×7 security.",
    tags:["Golf View","Modular Kitchen","Pool","Gym","Power Backup","Parking"], agent:"Priya Sharma", agentRole:"Senior Property Advisor" },
  { id:2,  name:"DLF Ultima — Garden Flat",        location:"Sector 81, Gurugram",    city:"Gurugram",   price:9800,  priceLabel:"₹98 L",    type:"For Sale",    beds:2, baths:2, area:1210, badge:"sale",
    img:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&q=80",
    desc:"Well-maintained 2 BHK in one of Gurugram's most sought-after addresses. Vastu-compliant layout, lush garden access, and excellent connectivity to NH-48.",
    tags:["Garden Access","Vastu Compliant","Metro Nearby","Security","Club Membership"], agent:"Rohit Verma", agentRole:"Property Consultant" },
  { id:3,  name:"Prestige Elysian — Studio",       location:"Whitefield, Bengaluru",  city:"Bengaluru",  price:5200,  priceLabel:"₹52 L",    type:"For Sale",    beds:1, baths:1, area:620,  badge:"sale",
    img:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80",
    desc:"Compact and efficient studio apartment in Bengaluru's IT hub. Fully furnished with premium fixtures. Ideal for working professionals or investors seeking rental income.",
    tags:["Fully Furnished","IT Hub","High Rental Yield","Lift","CCTV"], agent:"Anita Nair", agentRole:"Investment Advisor" },
  { id:4,  name:"Oberoi Realty — Penthouse",       location:"Goregaon East, Mumbai",  city:"Mumbai",     price:48000, priceLabel:"₹4.8 Cr",  type:"For Sale",    beds:4, baths:4, area:4200, badge:"sale",
    img:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1600607687939-ce8a6d9f1a11?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=400&q=80",
    desc:"Ultra-luxury 4 BHK penthouse with private terrace and sea view. Imported stone surfaces, smart home automation, private elevator lobby, and concierge services.",
    tags:["Sea View","Smart Home","Private Terrace","Concierge","Private Lift","Wine Cellar"], agent:"Kabir Mehta", agentRole:"Luxury Property Specialist" },
  { id:5,  name:"Piramal Revanta — 2BHK",          location:"Mulund West, Mumbai",    city:"Mumbai",     price:11200, priceLabel:"₹1.12 Cr", type:"For Sale",    beds:2, baths:2, area:920,  badge:"sale",
    img:"https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1560185008-b033106af5c3?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=400&q=80",
    desc:"Premium 2 BHK in Piramal's landmark township. Spacious rooms, high-speed elevators, landscaped podium garden, and proximity to Eastern Express Highway.",
    tags:["Township","Podium Garden","EV Charging","Library","Amphitheatre"], agent:"Sneha Kulkarni", agentRole:"Property Advisor" },
  { id:6,  name:"Sobha Royal Pavilion",             location:"Sarjapur, Bengaluru",    city:"Bengaluru",  price:16800, priceLabel:"₹1.68 Cr", type:"For Sale",    beds:3, baths:3, area:1890, badge:"sale",
    img:"https://images.unsplash.com/photo-1598228723793-52759bba239c?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=400&q=80",
    desc:"Lavish 3 BHK villa-style apartment spread across 1890 sq.ft. Double-height lobby, premium fittings, and resort-style amenities make this a rare find.",
    tags:["Villa Style","Double Height","Resort Amenities","Cricket Pitch","Kids Zone"], agent:"Deepak Rao", agentRole:"Senior Advisor" },
  { id:7,  name:"Mahindra Luminare — 3BHK",         location:"Sector 59, Gurugram",    city:"Gurugram",   price:22500, priceLabel:"₹2.25 Cr", type:"For Sale",    beds:3, baths:3, area:2250, badge:"sale",
    img:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1592595896551-12b371d546d5?w=400&q=80",
    desc:"Exclusive ultra-luxury 3 BHK by Mahindra Lifespaces. Sprawling layout with premium ACs, marble throughout, and curated club facilities spanning 3 acres.",
    tags:["Ultra Luxury","Marble Flooring","3-Acre Club","Squash Court","Terrace Lounge"], agent:"Meera Joshi", agentRole:"Luxury Advisor" },
  { id:8,  name:"Godrej Nature Plus — 2BHK",        location:"Hinjewadi, Pune",        city:"Pune",       price:7600,  priceLabel:"₹76 L",    type:"For Rent",    beds:2, baths:2, area:980,  badge:"rent",
    img:"https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1556020685-ae41abfc9365?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&q=80",
    desc:"Greenly-certified 2 BHK in Pune's most prominent IT township. Rent: ₹28,000/month. Semi-furnished with air conditioners, modular kitchen, and ample storage.",
    tags:["Green Certified","Semi-Furnished","IT Park Nearby","Yoga Deck","Running Track"], agent:"Vivek Patil", agentRole:"Rental Specialist" },
  { id:9,  name:"Embassy Springs — Villa",           location:"Devanahalli, Bengaluru", city:"Bengaluru",  price:38000, priceLabel:"₹3.8 Cr",  type:"New Project", beds:4, baths:4, area:3800, badge:"new",
    img:"https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&q=80",
    desc:"Upcoming luxury villa township near Bengaluru airport. Under construction; possession 2027. Over 200 acres of greenery, private swimming pool, and world-class sports facilities.",
    tags:["Launch Offer","Private Pool","Sports Hub","200 Acres","Possession 2027"], agent:"Arjun Singh", agentRole:"New Projects Head" },
  { id:10, name:"Tata Primanti — 2BHK",              location:"Sector 72, Gurugram",    city:"Gurugram",   price:8900,  priceLabel:"₹89 L",    type:"For Rent",    beds:2, baths:1, area:1100, badge:"rent",
    img:"https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1560185008-a33f5c7dbd78?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=400&q=80",
    desc:"Spacious 2 BHK available for rent in Tata Primanti's award-winning township. Semi-furnished. Rent ₹32,000/month. Excellent connectivity via Golf Course Ext. Road.",
    tags:["Award Winning","Semi-Furnished","Golf Course Road","Basketball Court","Mini Theatre"], agent:"Sunita Aggarwal", agentRole:"Rental Advisor" },
  { id:11, name:"Shapoorji Pallonji — 3BHK",         location:"Kandivali, Mumbai",      city:"Mumbai",     price:19500, priceLabel:"₹1.95 Cr", type:"For Sale",    beds:3, baths:2, area:1750, badge:"sale",
    img:"https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1560185009-5bf9f2849488?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1565182999561-18d7dc61c393?w=400&q=80",
    desc:"Brand new 3 BHK by the legendary Shapoorji Pallonji group. Vastu-compliant, RERA-registered, with a beautiful podium garden, kids play zone, and senior citizen corner.",
    tags:["RERA Registered","Vastu","Podium Garden","24×7 Water","Backup Generator"], agent:"Nisha Kapoor", agentRole:"Property Consultant" },
  { id:12, name:"Hiranandani Residency",              location:"Hitech City, Hyderabad", city:"Hyderabad",  price:12800, priceLabel:"₹1.28 Cr", type:"For Sale",    beds:3, baths:2, area:1520, badge:"sale",
    img:"https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    img2:"https://images.unsplash.com/photo-1600607687939-ce8a6d9f1a11?w=400&q=80",
    img3:"https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=400&q=80",
    desc:"Exquisite 3 BHK in Hiranandani's prestigious township in Hitech City. Facing the infinity pool. Superb work-from-home ambience with high-speed fibre broadband included.",
    tags:["Pool Facing","Fibre Broadband","Co-Working Space","EV Parking","Pet Friendly"], agent:"Karthik Reddy", agentRole:"Senior Advisor" },
];

const BADGE_COLORS = { sale:"#C4704A", rent:"#3B6D11", new:"#185FA5" };
const CITIES = ["Gurugram","Delhi","Mumbai","Bengaluru","Pune","Hyderabad"];
const TYPES  = ["For Sale","For Rent","New Project"];

// ─── STYLES ──────────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #FAF8F4; color: #1C1A18; }
  :root {
    --cream:#FAF8F4; --ink:#1C1A18; --muted:#6B6660; --border:#E4E0D8;
    --accent:#C4704A; --accent-light:#F5EBE4; --nav:#1C1A18;
    --card:#FFFFFF; --tag-bg:#F1EFE8; --green:#3B6D11; --green-light:#EAF3DE;
  }
`;

// ─── SUB-COMPONENTS ──────────────────────────────────────────────────────────
function Navbar() {
  return (
    <nav style={{ background:"var(--nav)", padding:"0 2rem", display:"flex", alignItems:"center",
      justifyContent:"space-between", height:58, position:"sticky", top:0, zIndex:100 }}>
      <div style={{ fontFamily:"'DM Serif Display', serif", color:"#FAF8F4", fontSize:22, letterSpacing:"-0.5px" }}>
        Have<span style={{ color:"var(--accent)", fontStyle:"italic" }}>n</span>ly
      </div>
      <ul style={{ display:"flex", gap:"2rem", listStyle:"none" }}>
        {["Buy","Rent","Sell","Agents"].map(l => (
          <li key={l}><a href="#" style={{ color: l==="Buy"?"#FAF8F4":"#888780", textDecoration:"none", fontSize:14 }}>{l}</a></li>
        ))}
      </ul>
      <button style={{ background:"var(--accent)", color:"#fff", border:"none", padding:"8px 18px",
        borderRadius:6, fontSize:13, fontWeight:500, cursor:"pointer", fontFamily:"'DM Sans', sans-serif" }}>
        List Property
      </button>
    </nav>
  );
}

function Hero({ search, setSearch, onSearch }) {
  return (
    <div style={{ background:"var(--nav)", padding:"3rem 2rem 4rem", textAlign:"center" }}>
      <div style={{ fontSize:12, letterSpacing:"2px", color:"var(--accent)", textTransform:"uppercase", fontWeight:500, marginBottom:"1rem" }}>
        Premium Real Estate
      </div>
      <h1 style={{ fontFamily:"'DM Serif Display', serif", fontSize:48, color:"#FAF8F4", lineHeight:1.1, marginBottom:"0.5rem" }}>
        Find Your <em style={{ color:"var(--accent)" }}>Perfect</em><br/>Home
      </h1>
      <p style={{ color:"#888780", fontSize:16, marginBottom:"2rem" }}>
        Over 4,200 verified listings across India's top cities
      </p>
      <div style={{ display:"flex", maxWidth:540, margin:"0 auto", background:"#fff",
        borderRadius:10, overflow:"hidden", border:"1.5px solid var(--border)" }}>
        <input
          type="text" value={search}
          onChange={e => setSearch(e.target.value)}
          onKeyDown={e => e.key === "Enter" && onSearch()}
          placeholder="Search by city, locality, or project..."
          style={{ flex:1, border:"none", padding:"12px 16px", fontSize:14, outline:"none",
            fontFamily:"'DM Sans', sans-serif", color:"var(--ink)", background:"transparent" }}
        />
        <button onClick={onSearch}
          style={{ background:"var(--accent)", border:"none", color:"#fff", padding:"12px 20px",
            fontSize:13, fontWeight:600, cursor:"pointer", fontFamily:"'DM Sans', sans-serif" }}>
          Search
        </button>
      </div>
    </div>
  );
}

function StatsBar() {
  const stats = [["4,200+","Active Listings"],["180+","Verified Agents"],["22","Cities Covered"],["₹1.2Cr","Avg. Deal Value"]];
  return (
    <div style={{ background:"#fff", borderBottom:"1px solid var(--border)", padding:"0.75rem 2rem",
      display:"flex", gap:"2.5rem", justifyContent:"center" }}>
      {stats.map(([num, label]) => (
        <div key={label} style={{ display:"flex", alignItems:"baseline", gap:6 }}>
          <span style={{ fontFamily:"'DM Serif Display', serif", fontSize:20, color:"var(--accent)" }}>{num}</span>
          <span style={{ fontSize:12, color:"var(--muted)" }}>{label}</span>
        </div>
      ))}
    </div>
  );
}

function Sidebar({ filters, setFilters, onApply, onClear }) {
  const toggle = (key, val) => {
    setFilters(f => ({
      ...f,
      [key]: f[key].includes(val) ? f[key].filter(x => x !== val) : [...f[key], val]
    }));
  };

  return (
    <div style={{ width:260, flexShrink:0 }}>
      <FilterCard title="Listing Type">
        {TYPES.map(t => (
          <label key={t} style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, cursor:"pointer", marginBottom:8 }}>
            <input type="checkbox" checked={filters.types.includes(t)}
              onChange={() => toggle("types", t)}
              style={{ accentColor:"var(--accent)", width:15, height:15 }} />
            {t}
          </label>
        ))}
      </FilterCard>

      <FilterCard title="Price Range (₹ Lakhs)">
        <div style={{ display:"flex", gap:8, alignItems:"center", marginBottom:8 }}>
          <input type="number" value={filters.minPrice}
            onChange={e => setFilters(f => ({ ...f, minPrice: +e.target.value }))}
            style={{ flex:1, border:"1px solid var(--border)", borderRadius:6, padding:"7px 10px",
              fontSize:13, outline:"none", fontFamily:"'DM Sans', sans-serif", background:"#FAF8F4" }}
            placeholder="Min" />
          <span style={{ fontSize:12, color:"var(--muted)" }}>–</span>
          <input type="number" value={filters.maxPrice}
            onChange={e => setFilters(f => ({ ...f, maxPrice: +e.target.value }))}
            style={{ flex:1, border:"1px solid var(--border)", borderRadius:6, padding:"7px 10px",
              fontSize:13, outline:"none", fontFamily:"'DM Sans', sans-serif", background:"#FAF8F4" }}
            placeholder="Max" />
        </div>
        <input type="range" min={0} max={50000} value={filters.maxPrice}
          onChange={e => setFilters(f => ({ ...f, maxPrice: +e.target.value }))}
          style={{ width:"100%", accentColor:"var(--accent)" }} />
      </FilterCard>

      <FilterCard title="Bedrooms">
        {[1,2,3,4].map(b => (
          <label key={b} style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, cursor:"pointer", marginBottom:8 }}>
            <input type="checkbox" checked={filters.beds.includes(b)}
              onChange={() => toggle("beds", b)}
              style={{ accentColor:"var(--accent)", width:15, height:15 }} />
            {b === 4 ? "4+ BHK" : `${b} BHK`}
          </label>
        ))}
      </FilterCard>

      <FilterCard title="City">
        {CITIES.map(c => (
          <label key={c} style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, cursor:"pointer", marginBottom:8 }}>
            <input type="checkbox" checked={filters.cities.includes(c)}
              onChange={() => toggle("cities", c)}
              style={{ accentColor:"var(--accent)", width:15, height:15 }} />
            {c}
          </label>
        ))}
      </FilterCard>

      <button onClick={onApply} style={{ width:"100%", background:"var(--accent)", border:"none",
        color:"#fff", padding:10, borderRadius:8, fontSize:13, fontWeight:600,
        cursor:"pointer", fontFamily:"'DM Sans', sans-serif", marginBottom:8 }}>
        Apply Filters
      </button>
      <button onClick={onClear} style={{ width:"100%", background:"transparent",
        border:"1px solid var(--border)", color:"var(--muted)", padding:8, borderRadius:8,
        fontSize:12, cursor:"pointer", fontFamily:"'DM Sans', sans-serif" }}>
        Clear All
      </button>
    </div>
  );
}

function FilterCard({ title, children }) {
  return (
    <div style={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:12,
      padding:"1.25rem", marginBottom:"1rem" }}>
      <div style={{ fontSize:11, letterSpacing:"1.5px", textTransform:"uppercase",
        color:"var(--muted)", fontWeight:600, marginBottom:"1rem" }}>{title}</div>
      {children}
    </div>
  );
}

function PropertyCard({ prop, onOpen, isFav, onToggleFav, listView }) {
  const [hovered, setHovered] = useState(false);
  const initials = prop.agent.split(" ").map(n => n[0]).join("");

  return (
    <div
      onClick={() => onOpen(prop)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background:"var(--card)", border:"1px solid var(--border)", borderRadius:14,
        overflow:"hidden", cursor:"pointer",
        transform: hovered ? "translateY(-3px)" : "none",
        boxShadow: hovered ? "0 8px 32px rgba(28,26,24,.1)" : "none",
        transition:"transform .2s, box-shadow .2s",
        display: listView ? "flex" : "block",
        height: listView ? 160 : "auto",
      }}>
      <div style={{ position:"relative", overflow:"hidden",
        width: listView ? 220 : "100%", flexShrink:0,
        height: listView ? "100%" : 200 }}>
        <img src={prop.img} alt={prop.name}
          style={{ width:"100%", height:"100%", objectFit:"cover",
            transform: hovered ? "scale(1.04)" : "none", transition:"transform .3s" }} />
        <span style={{ position:"absolute", top:12, left:12,
          background: BADGE_COLORS[prop.badge], color:"#fff",
          fontSize:11, fontWeight:600, padding:"4px 10px", borderRadius:20 }}>
          {prop.type}
        </span>
        <button onClick={e => { e.stopPropagation(); onToggleFav(prop.id); }}
          style={{ position:"absolute", top:12, right:12, width:32, height:32,
            background:"rgba(255,255,255,.9)", border:"none", borderRadius:"50%",
            fontSize:16, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
          {isFav ? "❤️" : "🤍"}
        </button>
      </div>

      <div style={{ padding:"1rem", flex:1, display:"flex", flexDirection:"column", justifyContent:"space-between" }}>
        <div>
          <div style={{ fontFamily:"'DM Serif Display', serif", fontSize:22, color:"var(--ink)", marginBottom:3 }}>
            {prop.priceLabel}
            {prop.badge === "rent" && <small style={{ fontFamily:"'DM Sans', sans-serif", fontSize:13, color:"var(--muted)", fontWeight:400 }}> /mo</small>}
          </div>
          <div style={{ fontSize:14, fontWeight:500, color:"var(--ink)", marginBottom:4,
            whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{prop.name}</div>
          <div style={{ fontSize:12, color:"var(--muted)", marginBottom:"0.75rem" }}>📍 {prop.location}</div>
        </div>
        <div style={{ display:"flex", gap:12, paddingTop:"0.75rem", borderTop:"1px solid var(--border)" }}>
          <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:12, color:"var(--muted)" }}>🛏 {prop.beds} Beds</span>
          <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:12, color:"var(--muted)" }}>🚿 {prop.baths} Baths</span>
          <span style={{ display:"flex", alignItems:"center", gap:4, fontSize:12, color:"var(--muted)" }}>📐 {prop.area.toLocaleString()} sq.ft</span>
        </div>
      </div>
    </div>
  );
}

function DetailModal({ prop, onClose, isFav, onToggleFav, onToast }) {
  if (!prop) return null;
  const initials = prop.agent.split(" ").map(n => n[0]).join("");

  return (
    <div onClick={e => e.target === e.currentTarget && onClose()}
      style={{ position:"fixed", inset:0, background:"rgba(28,26,24,.55)", zIndex:200,
        display:"flex", alignItems:"flex-start", justifyContent:"center",
        padding:"2rem", overflowY:"auto" }}>
      <div style={{ background:"var(--card)", borderRadius:16, maxWidth:780, width:"100%",
        position:"relative", overflow:"hidden",
        animation:"slideUp .25s ease" }}>
        <style>{`@keyframes slideUp { from{transform:translateY(30px);opacity:0} to{transform:translateY(0);opacity:1} }`}</style>

        <button onClick={onClose}
          style={{ position:"absolute", top:16, right:16, width:36, height:36,
            background:"rgba(255,255,255,.9)", border:"none", borderRadius:"50%",
            fontSize:18, cursor:"pointer", zIndex:10, display:"flex", alignItems:"center", justifyContent:"center" }}>
          ✕
        </button>

        {/* Image strip */}
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr", gap:4, height:320 }}>
          <img src={prop.img} alt={prop.name} style={{ width:"100%", height:320, objectFit:"cover" }} />
          <div style={{ display:"grid", gridTemplateRows:"1fr 1fr", gap:4 }}>
            <img src={prop.img2} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
            <img src={prop.img3} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} />
          </div>
        </div>

        <div style={{ padding:"1.75rem" }}>
          {/* Header */}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"1rem" }}>
            <div>
              <div style={{ fontFamily:"'DM Serif Display', serif", fontSize:32, color:"var(--ink)" }}>
                {prop.priceLabel}
                {prop.badge === "rent" && <span style={{ fontFamily:"'DM Sans', sans-serif", fontSize:16, color:"var(--muted)" }}> /mo</span>}
              </div>
              <span style={{ display:"inline-block", background:"var(--accent-light)", color:"var(--accent)",
                fontSize:12, fontWeight:600, padding:"5px 12px", borderRadius:20, marginTop:4 }}>
                {prop.type}
              </span>
            </div>
            <button onClick={() => onToggleFav(prop.id)}
              style={{ fontSize:24, background:"none", border:"none", cursor:"pointer" }}>
              {isFav ? "❤️" : "🤍"}
            </button>
          </div>

          <div style={{ fontSize:18, fontWeight:500, marginBottom:4 }}>{prop.name}</div>
          <div style={{ fontSize:13, color:"var(--muted)", marginBottom:"1.25rem" }}>📍 {prop.location}</div>

          {/* Stats */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:12,
            background:"#FAF8F4", borderRadius:10, padding:"1rem", marginBottom:"1.25rem" }}>
            {[["🛏", prop.beds, "Bedrooms"], ["🚿", prop.baths, "Bathrooms"],
              ["📐", prop.area.toLocaleString(), "Sq.ft"], ["✅", "A+", "RERA Grade"]].map(([icon, val, label]) => (
              <div key={label} style={{ textAlign:"center" }}>
                <span style={{ fontFamily:"'DM Serif Display', serif", fontSize:20, color:"var(--ink)", display:"block" }}>{icon} {val}</span>
                <span style={{ fontSize:11, color:"var(--muted)", display:"block", marginTop:2 }}>{label}</span>
              </div>
            ))}
          </div>

          {/* Agent */}
          <div style={{ display:"flex", alignItems:"center", gap:12, background:"#FAF8F4",
            borderRadius:10, padding:"1rem", marginBottom:"1.25rem" }}>
            <div style={{ width:44, height:44, borderRadius:"50%", background:"var(--accent-light)",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontWeight:600, fontSize:16, color:"var(--accent)" }}>{initials}</div>
            <div>
              <div style={{ fontSize:14, fontWeight:500 }}>{prop.agent}</div>
              <div style={{ fontSize:12, color:"var(--muted)" }}>{prop.agentRole}</div>
            </div>
            <button onClick={() => onToast(`📞 Connecting you to ${prop.agent}...`)}
              style={{ marginLeft:"auto", background:"var(--card)", border:"1px solid var(--border)",
                padding:"7px 14px", borderRadius:8, fontSize:12, cursor:"pointer",
                fontFamily:"'DM Sans', sans-serif", fontWeight:500 }}>
              Contact
            </button>
          </div>

          {/* Description */}
          <p style={{ fontSize:14, color:"var(--muted)", lineHeight:1.7, marginBottom:"1.5rem" }}>{prop.desc}</p>

          {/* Tags */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:"1.5rem" }}>
            {prop.tags.map(t => (
              <span key={t} style={{ background:"#F1EFE8", color:"var(--muted)",
                fontSize:12, padding:"5px 12px", borderRadius:20 }}>{t}</span>
            ))}
          </div>

          {/* Actions */}
          <div style={{ display:"flex", gap:12 }}>
            <button onClick={() => onToast(`📅 Visit scheduled for ${prop.name}!`)}
              style={{ flex:1, background:"var(--accent)", color:"#fff", border:"none", padding:12,
                borderRadius:10, fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"'DM Sans', sans-serif" }}>
              Schedule Visit
            </button>
            <button onClick={() => onToast(`📩 Enquiry sent for ${prop.name}!`)}
              style={{ flex:1, background:"transparent", color:"var(--ink)", border:"1.5px solid var(--border)",
                padding:12, borderRadius:10, fontSize:14, fontWeight:500, cursor:"pointer", fontFamily:"'DM Sans', sans-serif" }}>
              Send Enquiry
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Toast({ message }) {
  if (!message) return null;
  return (
    <div style={{ position:"fixed", bottom:"2rem", right:"2rem", background:"#1C1A18",
      color:"#FAF8F4", padding:"12px 20px", borderRadius:10, fontSize:14, zIndex:999,
      animation:"fadeInOut 2.5s forwards" }}>
      <style>{`@keyframes fadeInOut{0%{opacity:0;transform:translateY(10px)}10%{opacity:1;transform:translateY(0)}80%{opacity:1}100%{opacity:0}}`}</style>
      {message}
    </div>
  );
}

// ─── MAIN APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [search, setSearch]       = useState("");
  const [activeSearch, setActive] = useState("");
  const [view, setView]           = useState("grid");   // grid | list
  const [sort, setSort]           = useState("default");
  const [detail, setDetail]       = useState(null);
  const [favs, setFavs]           = useState(new Set());
  const [toast, setToast]         = useState("");
  const [toastKey, setToastKey]   = useState(0);

  const [filters, setFilters] = useState({
    types:  [...TYPES],
    cities: [...CITIES],
    beds:   [1, 2, 3, 4],
    minPrice: 0,
    maxPrice: 50000,
  });

  const showToast = msg => { setToast(msg); setToastKey(k => k + 1); setTimeout(() => setToast(""), 2600); };

  const toggleFav = id => setFavs(prev => {
    const next = new Set(prev);
    next.has(id) ? next.delete(id) : next.add(id);
    showToast(next.has(id) ? "❤️ Added to favourites" : "🤍 Removed from favourites");
    return next;
  });

  const filtered = useMemo(() => {
    let list = PROPERTIES.filter(p => {
      if (!filters.types.includes(p.type)) return false;
      if (!filters.cities.includes(p.city)) return false;
      const bedOk = filters.beds.some(b => b === 4 ? p.beds >= 4 : p.beds === b);
      if (!bedOk) return false;
      if (p.price < filters.minPrice || p.price > filters.maxPrice) return false;
      if (activeSearch) {
        const q = activeSearch.toLowerCase();
        if (!p.name.toLowerCase().includes(q) && !p.location.toLowerCase().includes(q) && !p.city.toLowerCase().includes(q)) return false;
      }
      return true;
    });

    if (sort === "price-asc")  list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "area")       list = [...list].sort((a, b) => b.area - a.area);
    return list;
  }, [filters, sort, activeSearch]);

  return (
    <>
      <style>{css}</style>
      <Navbar />
      <Hero search={search} setSearch={setSearch} onSearch={() => setActive(search)} />
      <StatsBar />

      <div style={{ display:"flex", maxWidth:1200, margin:"0 auto", padding:"2rem", gap:"2rem" }}>
        <Sidebar
          filters={filters}
          setFilters={setFilters}
          onApply={() => {}}
          onClear={() => {
            setFilters({ types:[...TYPES], cities:[...CITIES], beds:[1,2,3,4], minPrice:0, maxPrice:50000 });
            setSearch(""); setActive("");
          }}
        />

        <div style={{ flex:1, minWidth:0 }}>
          {/* Header row */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"1.25rem" }}>
            <div style={{ fontSize:14, color:"var(--muted)" }}>
              <strong style={{ color:"var(--ink)" }}>{filtered.length}</strong> properties found
            </div>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <select value={sort} onChange={e => setSort(e.target.value)}
                style={{ border:"1px solid var(--border)", borderRadius:6, padding:"7px 12px",
                  fontSize:13, color:"var(--ink)", background:"#fff", cursor:"pointer",
                  fontFamily:"'DM Sans', sans-serif", outline:"none" }}>
                <option value="default">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="area">Largest First</option>
              </select>
              {["grid","list"].map(v => (
                <button key={v} onClick={() => setView(v)}
                  style={{ border:"1px solid var(--border)", borderRadius:6, padding:"7px 10px",
                    fontSize:14, cursor:"pointer", fontFamily:"'DM Sans', sans-serif",
                    background: view === v ? "var(--accent)" : "#fff",
                    color: view === v ? "#fff" : "var(--ink)",
                    borderColor: view === v ? "var(--accent)" : "var(--border)" }}>
                  {v === "grid" ? "⊞" : "≡"}
                </button>
              ))}
            </div>
          </div>

          {/* Grid / List */}
          {filtered.length === 0
            ? <div style={{ textAlign:"center", padding:"4rem 2rem", color:"var(--muted)", fontSize:15 }}>
                No properties match your filters.
              </div>
            : <div style={view === "grid"
                ? { display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(280px,1fr))", gap:"1.25rem" }
                : { display:"flex", flexDirection:"column", gap:"1rem" }}>
                {filtered.map(p => (
                  <PropertyCard key={p.id} prop={p}
                    onOpen={setDetail}
                    isFav={favs.has(p.id)}
                    onToggleFav={toggleFav}
                    listView={view === "list"} />
                ))}
              </div>
          }

          {/* Pagination */}
          <div style={{ display:"flex", gap:6, justifyContent:"center", marginTop:"2rem" }}>
            {[1,2,3,"›"].map((n,i) => (
              <button key={i}
                style={{ width:36, height:36, border:"1px solid var(--border)",
                  background: n===1 ? "var(--accent)" : "#fff",
                  color: n===1 ? "#fff" : "var(--ink)",
                  borderColor: n===1 ? "var(--accent)" : "var(--border)",
                  borderRadius:8, fontSize:13, cursor:"pointer", fontFamily:"'DM Sans', sans-serif",
                  display:"flex", alignItems:"center", justifyContent:"center" }}>
                {n}
              </button>
            ))}
          </div>
        </div>
      </div>

      <DetailModal
        prop={detail}
        onClose={() => setDetail(null)}
        isFav={detail ? favs.has(detail.id) : false}
        onToggleFav={toggleFav}
        onToast={showToast}
      />

      {toast && <Toast key={toastKey} message={toast} />}
    </>
  );
}
