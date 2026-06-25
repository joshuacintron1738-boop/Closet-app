import { useState, useRef } from "react";
import { RotateCw, Shirt, Search, ShoppingCart, ChevronLeft, User, Check, Settings, ChevronRight, Heart, X } from "lucide-react";

const DEFAULT_OUTFIT = {
  Top: { id: 1, name: "Cream Knit Sweater", color: "#E8E2D8" },
  Bottom: { id: 2, name: "Wide Leg Trouser", color: "#3A3A3A" },
  Shoes: { id: 3, name: "White Leather Loafer", color: "#FAF7F2" },
  Dress: null,
};

const CLOSET_ITEMS = [
  { id: 1, name: "Cream Knit Sweater", category: "Top", color: "#E8E2D8", worn: true, brand: "Everlane", favorite: true, price: "$68", size: "M", sizes: ["XS", "S", "M", "L", "XL"], description: "A relaxed ribbed-knit sweater in soft cotton, with a rounded neckline and dropped shoulders. Layers easily over collared shirts or worn alone." },
  { id: 2, name: "Wide Leg Trouser", category: "Bottom", color: "#3A3A3A", worn: true, brand: "Madewell", favorite: false, price: "$98", size: "8", sizes: ["00", "0", "2", "4", "6", "8", "10", "12"], description: "High-rise tailored trouser with a fluid wide leg and front crease. Mid-weight twill that holds its shape without feeling stiff." },
  { id: 3, name: "White Leather Loafer", category: "Shoes", color: "#FAF7F2", worn: true, brand: "Sezane", favorite: true, price: "$165", size: "8", sizes: ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5"], description: "Classic penny loafer in smooth white leather with a stacked low heel. Cushioned insole for all-day wear." },
  { id: 4, name: "Vermilion Crop Tee", category: "Top", color: "#FF4D2E", worn: false, brand: "COS", favorite: false, price: "$45", size: "S", sizes: ["XS", "S", "M", "L"], description: "Boxy cropped tee in heavyweight cotton jersey. Slightly oversized through the body with a clean ribbed collar." },
  { id: 5, name: "Black Slip Dress", category: "Dress", color: "#1A1A1A", worn: false, brand: "Reformation", favorite: true, price: "$148", size: "M", sizes: ["XS", "S", "M", "L", "XL"], description: "Bias-cut slip dress in matte satin with adjustable straps. Falls just below the knee with a subtle side slit." },
  { id: 6, name: "Taupe Linen Shirt", category: "Top", color: "#6B6258", worn: false, brand: "Aritzia", favorite: false, price: "$72", size: "M", sizes: ["XS", "S", "M", "L", "XL"], description: "Relaxed-fit button-down in washed linen. Breathable and slightly textured, meant to be worn open or tucked." },
  { id: 7, name: "Denim Straight Jean", category: "Bottom", color: "#4A5D6E", worn: false, brand: "Levi's", favorite: false, price: "$89", size: "28", sizes: ["24", "25", "26", "27", "28", "29", "30", "31", "32"], description: "Mid-rise straight-leg jean in rigid denim that softens with wear. Classic five-pocket styling." },
  { id: 8, name: "Stone Trench Coat", category: "Outerwear", color: "#C9BFA8", worn: false, brand: "Zara", favorite: false, price: "$129", size: "M", sizes: ["XS", "S", "M", "L", "XL"], description: "Double-breasted trench in cotton-blend gabardine with a belted waist and storm flap. Knee-length, fully lined." },
  { id: 9, name: "Black Ankle Boot", category: "Shoes", color: "#262626", worn: false, brand: "Everlane", favorite: false, price: "$112", size: "8", sizes: ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10"], description: "Chelsea-style ankle boot in matte leather with an elastic side panel and pull tab. Stacked block heel." },
];

const SAVED_BRANDS = [
  { id: "b1", name: "Everlane", note: "Basics, knitwear", pieceCount: 2 },
  { id: "b2", name: "Reformation", note: "Dresses, occasion wear", pieceCount: 1 },
  { id: "b3", name: "Sezane", note: "Shoes, French girl staples", pieceCount: 1 },
  { id: "b4", name: "Aritzia", note: "Workwear, tailoring", pieceCount: 1 },
];

const CLOSET_FILTERS = ["All", "Top", "Bottom", "Dress", "Outerwear", "Shoes"];

function AvatarFigure({ rotation, outfit }) {
  const wearingDress = !!outfit.Dress;
  const topColor = wearingDress ? outfit.Dress.color : outfit.Top?.color || "#E8E2D8";
  const bottomColor = wearingDress ? outfit.Dress.color : outfit.Bottom?.color || "#3A3A3A";
  const shoeColor = outfit.Shoes?.color || "#FAF7F2";

  return (
    <g transform={`translate(150, 0)`}>
      <g transform={`scale(${0.4 + 0.6 * Math.abs(Math.cos((rotation * Math.PI) / 180))}, 1) translate(${-20 * Math.sin((rotation * Math.PI) / 180)}, 0)`}>
        {/* Head */}
        <ellipse cx="0" cy="55" rx="22" ry="26" fill="#D4A883" />
        {/* Neck */}
        <rect x="-8" y="76" width="16" height="14" fill="#D4A883" />

        {/* Left arm: sleeve + forearm */}
        <path
          d="M -44 95 Q -58 100 -60 150 L -62 205 Q -62 215 -54 215 L -46 215 Q -42 215 -42 205 L -44 155 Q -44 120 -38 95 Z"
          fill={topColor}
          stroke="#1A1A1A"
          strokeWidth="1.5"
        />
        {/* Left hand: palm + fingers */}
        <g>
          <ellipse cx="-54" cy="222" rx="10" ry="11" fill="#D4A883" stroke="#1A1A1A" strokeWidth="1.25" />
          <rect x="-61" y="228" width="4" height="14" rx="2" fill="#D4A883" stroke="#1A1A1A" strokeWidth="1" />
          <rect x="-56" y="230" width="4" height="15" rx="2" fill="#D4A883" stroke="#1A1A1A" strokeWidth="1" />
          <rect x="-51" y="230" width="4" height="14.5" rx="2" fill="#D4A883" stroke="#1A1A1A" strokeWidth="1" />
          <rect x="-46" y="228" width="4" height="12" rx="2" fill="#D4A883" stroke="#1A1A1A" strokeWidth="1" />
        </g>

        {/* Right arm: sleeve + forearm */}
        <path
          d="M 44 95 Q 58 100 60 150 L 62 205 Q 62 215 54 215 L 46 215 Q 42 215 42 205 L 44 155 Q 44 120 38 95 Z"
          fill={topColor}
          stroke="#1A1A1A"
          strokeWidth="1.5"
        />
        {/* Right hand: palm + fingers */}
        <g>
          <ellipse cx="54" cy="222" rx="10" ry="11" fill="#D4A883" stroke="#1A1A1A" strokeWidth="1.25" />
          <rect x="57" y="228" width="4" height="14" rx="2" fill="#D4A883" stroke="#1A1A1A" strokeWidth="1" />
          <rect x="52" y="230" width="4" height="15" rx="2" fill="#D4A883" stroke="#1A1A1A" strokeWidth="1" />
          <rect x="47" y="230" width="4" height="14.5" rx="2" fill="#D4A883" stroke="#1A1A1A" strokeWidth="1" />
          <rect x="42" y="228" width="4" height="12" rx="2" fill="#D4A883" stroke="#1A1A1A" strokeWidth="1" />
        </g>

        {/* Torso / top (or dress bodice) */}
        <path
          d="M -45 90 Q -50 95 -48 160 L -42 250 L 42 250 L 48 160 Q 50 95 45 90 Q 30 80 0 80 Q -30 80 -45 90 Z"
          fill={topColor}
          stroke="#1A1A1A"
          strokeWidth="1.5"
        />
        {/* Sleeve detail lines */}
        <line x1="-44" y1="120" x2="-48" y2="160" stroke="#1A1A1A" strokeOpacity="0.15" strokeWidth="2" />
        <line x1="44" y1="120" x2="48" y2="160" stroke="#1A1A1A" strokeOpacity="0.15" strokeWidth="2" />

        {/* Legs / bottom (or dress skirt) */}
        <path
          d="M -42 250 L -38 400 Q -38 410 -28 410 L -10 410 L -8 270 L 8 270 L 10 410 L 28 410 Q 38 410 38 400 L 42 250 Z"
          fill={bottomColor}
          stroke="#1A1A1A"
          strokeWidth="1.5"
        />

        {/* Shoes */}
        <ellipse cx="-19" cy="415" rx="16" ry="8" fill={shoeColor} stroke="#1A1A1A" strokeWidth="1.5" />
        <ellipse cx="19" cy="415" rx="16" ry="8" fill={shoeColor} stroke="#1A1A1A" strokeWidth="1.5" />
      </g>
    </g>
  );
}

const SEARCHABLE_PRODUCTS = [
  { id: 101, name: "Cream Ribbed Knit", brand: "Everlane", price: "$68", priceValue: 68, color: "#E8E2D8", category: "Top", sizes: ["XS", "S", "M", "L", "XL"], description: "A relaxed ribbed-knit sweater in soft cotton, with a rounded neckline and dropped shoulders. Layers easily over collared shirts or worn alone." },
  { id: 102, name: "Vermilion Crop Tee", brand: "COS", price: "$45", priceValue: 45, color: "#FF4D2E", category: "Top", sizes: ["XS", "S", "M", "L"], description: "Boxy cropped tee in heavyweight cotton jersey. Slightly oversized through the body with a clean ribbed collar." },
  { id: 103, name: "Taupe Linen Shirt", brand: "Aritzia", price: "$72", priceValue: 72, color: "#6B6258", category: "Top", sizes: ["XS", "S", "M", "L", "XL"], description: "Relaxed-fit button-down in washed linen. Breathable and slightly textured, meant to be worn open or tucked." },
  { id: 104, name: "Wide Leg Trouser", brand: "Madewell", price: "$98", priceValue: 98, color: "#3A3A3A", category: "Bottom", sizes: ["00", "0", "2", "4", "6", "8", "10", "12"], description: "High-rise tailored trouser with a fluid wide leg and front crease. Mid-weight twill that holds its shape without feeling stiff." },
  { id: 105, name: "Black Slip Dress", brand: "Reformation", price: "$148", priceValue: 148, color: "#1A1A1A", category: "Dress", sizes: ["XS", "S", "M", "L", "XL"], description: "Bias-cut slip dress in matte satin with adjustable straps. Falls just below the knee with a subtle side slit." },
  { id: 106, name: "Denim Straight Jean", brand: "Levi's", price: "$89", priceValue: 89, color: "#4A5D6E", category: "Bottom", sizes: ["24", "25", "26", "27", "28", "29", "30", "31", "32"], description: "Mid-rise straight-leg jean in rigid denim that softens with wear. Classic five-pocket styling." },
  { id: 107, name: "Stone Trench Coat", brand: "Zara", price: "$129", priceValue: 129, color: "#C9BFA8", category: "Top", sizes: ["XS", "S", "M", "L", "XL"], description: "Double-breasted trench in cotton-blend gabardine with a belted waist and storm flap. Knee-length, fully lined." },
  { id: 108, name: "White Leather Loafer", brand: "Sezane", price: "$165", priceValue: 165, color: "#FAF7F2", category: "Shoes", sizes: ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5"], description: "Classic penny loafer in smooth white leather with a stacked low heel. Cushioned insole for all-day wear." },
];

function ProductDetailOverlay({ item, onClose, onWear, onAddToCart, inCart }) {
  const [selectedSize, setSelectedSize] = useState(item.size || item.sizes?.[Math.floor((item.sizes?.length || 1) / 2)] || null);

  return (
    <div className="absolute inset-0 z-20 bg-white flex flex-col">
      <div className="flex items-center justify-between px-5 pt-6 pb-3 border-b border-[#1A1A1A]/10">
        <p className="text-[10px] tracking-[0.2em] uppercase text-[#D2A679]" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
          Product details
        </p>
        <button onClick={onClose} aria-label="Close" className="text-[#D2A679]">
          <X size={20} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5">
        <div
          className="w-full aspect-square rounded-2xl border border-[#1A1A1A]/10 flex items-center justify-center mb-4"
          style={{ backgroundColor: item.color }}
        >
          <Shirt size={36} className="text-[#D2A679]/25" />
        </div>

        <p className="text-[11px] uppercase tracking-wide text-[#D2A679]" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
          {item.brand}
        </p>
        <h2 className="text-[22px] leading-tight text-[#D2A679] mt-1" style={{ fontFamily: "Georgia, serif" }}>
          {item.name}
        </h2>
        {item.price && (
          <p className="text-[15px] text-[#D2A679]/80 mt-1" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
            {item.price}
          </p>
        )}

        {item.sizes && item.sizes.length > 0 && (
          <div className="mt-5">
            <p className="text-[10px] tracking-[0.15em] uppercase text-[#D2A679]/70 mb-2" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
              Size
            </p>
            <div className="flex flex-wrap gap-2">
              {item.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSelectedSize(s)}
                  className="text-[12px] px-3.5 py-2 rounded-full border min-w-[2.5rem] text-center"
                  style={{
                    fontFamily: "Helvetica Neue, Arial, sans-serif",
                    backgroundColor: selectedSize === s ? "#1A1A1A" : "transparent",
                    color: "#D2A679",
                    borderColor: selectedSize === s ? "#1A1A1A" : "#1A1A1A30",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {item.description && (
          <div className="mt-5">
            <p className="text-[10px] tracking-[0.15em] uppercase text-[#D2A679]/70 mb-2" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
              Description
            </p>
            <p className="text-[13px] text-[#D2A679] leading-relaxed" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
              {item.description}
            </p>
          </div>
        )}

        {onWear && (
          <button
            onClick={() => onWear(item)}
            className="w-full text-[12px] uppercase tracking-wide px-4 py-3 rounded-full bg-[#1A1A1A] text-[#D2A679] mt-6"
            style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
          >
            Wear this
          </button>
        )}

        {onAddToCart && (
          <button
            onClick={() => onAddToCart(item)}
            className="w-full text-[12px] uppercase tracking-wide px-4 py-3 rounded-full flex items-center justify-center gap-1.5 mt-2"
            style={{
              fontFamily: "Helvetica Neue, Arial, sans-serif",
              backgroundColor: "transparent",
              color: "#D2A679",
              border: "1px solid #1A1A1A30",
            }}
          >
            {inCart ? <Check size={13} className="text-[#D2A679]" /> : <ShoppingCart size={13} className="text-[#D2A679]" />}
            {inCart ? "In cart" : "Add to cart"}
          </button>
        )}
      </div>
    </div>
  );
}

function SearchScreen({ onTryOn, onAddToCloset, onBack, cartItems, onToggleCartItem }) {
  const [query, setQuery] = useState("");
  const [closetedIds, setClosetedIds] = useState([]);
  const [detailItem, setDetailItem] = useState(null);
  const [toast, setToast] = useState(null);

  const results = query.trim()
    ? SEARCHABLE_PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase())
      )
    : SEARCHABLE_PRODUCTS;

  function handleAddToCloset(product) {
    if (closetedIds.includes(product.id)) return;
    setClosetedIds((prev) => [...prev, product.id]);
    onAddToCloset(product);
    setToast(`${product.name} added to closet`);
    setTimeout(() => setToast(null), 2200);
  }

  return (
    <div className="relative flex flex-col h-full bg-[#FFFFFF]">
      {detailItem && (
        <ProductDetailOverlay
          item={detailItem}
          onClose={() => setDetailItem(null)}
          onWear={(item) => {
            onTryOn(item);
            setDetailItem(null);
          }}
          onAddToCart={onToggleCartItem}
          inCart={cartItems.some((i) => i.id === detailItem.id)}
        />
      )}
      {toast && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 bg-[#1A1A1A] text-[#D2A679] text-[11px] uppercase tracking-wide px-4 py-2 rounded-full whitespace-nowrap">
          {toast}
        </div>
      )}
      <div className="flex items-center gap-3 px-5 pt-6 pb-4 border-b border-[#1A1A1A]/10">
        <button onClick={onBack} aria-label="Back to avatar" className="text-[#D2A679]">
          <ChevronLeft size={22} />
        </button>
        <div className="flex-1 flex items-center gap-2 bg-[#E8E2D8] rounded-full px-4 py-2.5">
          <Search size={16} className="text-[#D2A679]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any piece, any seller"
            className="bg-transparent outline-none text-sm text-[#D2A679] placeholder:text-[#D2A679]/50 flex-1"
            style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
        <p className="text-[10px] tracking-[0.15em] uppercase text-[#D2A679] mb-2" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
          {query.trim() ? `Results for "${query}"` : "From sellers across the web"}
        </p>
        {results.length === 0 && (
          <p className="text-[13px] text-[#D2A679]/60" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
            No pieces found. Try a different brand or item name.
          </p>
        )}
        {results.map((r) => {
          const inCart = cartItems.some((i) => i.id === r.id);
          return (
            <div key={r.id} className="bg-white rounded-2xl p-3 border border-[#1A1A1A]/8">
              <button
                onClick={() => setDetailItem(r)}
                className="flex items-center gap-4 w-full text-left"
                aria-label={`View details for ${r.name}`}
              >
                <div
                  className="w-16 h-16 rounded-xl flex-shrink-0 border border-[#1A1A1A]/8"
                  style={{ backgroundColor: r.color }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] uppercase tracking-wide text-[#D2A679]" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
                    {r.brand}
                  </p>
                  <p className="text-[15px] text-[#D2A679] leading-tight" style={{ fontFamily: "Georgia, serif" }}>
                    {r.name}
                  </p>
                  <p className="text-[13px] text-[#D2A679]/70 mt-0.5" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
                    {r.price}
                  </p>
                </div>
              </button>
              <div className="flex gap-2 mt-3">
                <button
                  onClick={() => onTryOn(r)}
                  className="flex-1 text-[11px] uppercase tracking-wide px-3 py-2 rounded-full border border-[#1A1A1A]/20 text-[#D2A679]"
                  style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
                >
                  Try on
                </button>
                <button
                  onClick={() => onToggleCartItem(r)}
                  className="flex-1 text-[11px] uppercase tracking-wide px-3 py-2 rounded-full flex items-center justify-center gap-1.5"
                  style={{
                    fontFamily: "Helvetica Neue, Arial, sans-serif",
                    backgroundColor: inCart ? "#1A1A1A" : "transparent",
                    color: "#D2A679",
                    border: inCart ? "none" : "1px solid #1A1A1A20",
                  }}
                >
                  {inCart ? <Check size={12} className="text-[#D2A679]" /> : <ShoppingCart size={12} className="text-[#D2A679]" />}
                  {inCart ? "In cart" : "Add to cart"}
                </button>
              </div>
              <button
                onClick={() => handleAddToCloset(r)}
                disabled={closetedIds.includes(r.id)}
                className="w-full text-[11px] uppercase tracking-wide px-3 py-2 rounded-full flex items-center justify-center gap-1.5 mt-2"
                style={{
                  fontFamily: "Helvetica Neue, Arial, sans-serif",
                  backgroundColor: "transparent",
                  color: "#D2A679",
                  border: "1px solid #1A1A1A20",
                  opacity: closetedIds.includes(r.id) ? 0.6 : 1,
                }}
              >
                {closetedIds.includes(r.id) ? <Check size={12} className="text-[#D2A679]" /> : null}
                {closetedIds.includes(r.id) ? "In your closet" : "Add to closet"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CartScreen({ cartItems, onToggleCartItem, onBack }) {
  const cartTotal = cartItems.reduce((sum, p) => {
    const value = p.priceValue ?? parseFloat(String(p.price).replace(/[^0-9.]/g, "")) ?? 0;
    return sum + (Number.isFinite(value) ? value : 0);
  }, 0);

  return (
    <div className="flex flex-col h-full bg-[#FFFFFF]">
      <div className="flex items-center gap-3 px-5 pt-6 pb-4 border-b border-[#1A1A1A]/10">
        <button onClick={onBack} aria-label="Back to avatar" className="text-[#D2A679]">
          <ChevronLeft size={22} />
        </button>
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#D2A679]" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
          </p>
          <h1 className="text-[20px] leading-none text-[#D2A679] mt-0.5" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
            Your cart
          </h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
        {cartItems.length === 0 && (
          <p className="text-[13px] text-[#D2A679]/60" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
            Your cart is empty. Add pieces from Search or your Closet to see them here.
          </p>
        )}
        {cartItems.map((r) => (
          <div key={r.id} className="flex items-center gap-4 bg-white rounded-2xl p-3 border border-[#1A1A1A]/8">
            <div
              className="w-16 h-16 rounded-xl flex-shrink-0 border border-[#1A1A1A]/8"
              style={{ backgroundColor: r.color }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-[11px] uppercase tracking-wide text-[#D2A679]" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
                {r.brand}
              </p>
              <p className="text-[15px] text-[#D2A679] leading-tight" style={{ fontFamily: "Georgia, serif" }}>
                {r.name}
              </p>
              <p className="text-[13px] text-[#D2A679]/70 mt-0.5" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
                {r.price}
              </p>
            </div>
            <button
              onClick={() => onToggleCartItem(r)}
              aria-label={`Remove ${r.name} from cart`}
              className="flex-shrink-0 text-[11px] uppercase tracking-wide px-3 py-2 rounded-full border border-[#1A1A1A]/20 text-[#D2A679]"
              style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {cartItems.length > 0 && (
        <div className="px-5 py-4 border-t border-[#1A1A1A]/10 bg-white">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[11px] uppercase tracking-wide text-[#D2A679]" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
              {cartItems.length} {cartItems.length === 1 ? "item" : "items"} in cart
            </p>
            <p className="text-[18px] text-[#D2A679]" style={{ fontFamily: "Georgia, serif" }}>
              ${cartTotal.toFixed(2)}
            </p>
          </div>
          <button
            className="w-full text-[12px] uppercase tracking-wide px-4 py-3 rounded-full bg-[#1A1A1A] text-[#D2A679] mt-2"
            style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
          >
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

function ClosetPieceGrid({ items, wornIds, favoriteIds, onSelectItem, onToggleFavorite, onOpenDetail, onLongPressItem, emptyMessage }) {
  const pressTimer = useRef(null);

  function startPress(item) {
    pressTimer.current = setTimeout(() => {
      onLongPressItem(item);
      pressTimer.current = null;
    }, 550);
  }
  function cancelPress() {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  }

  if (items.length === 0) {
    return (
      <p className="text-[13px] text-[#D2A679]/60 px-1" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
        {emptyMessage}
      </p>
    );
  }
  return (
    <div className="grid grid-cols-3 gap-3">
      {items.map((item) => {
        const isFavorite = favoriteIds.has(item.id);
        return (
          <div key={item.id} className="text-left">
            <button
              onClick={() => onOpenDetail(item)}
              onMouseDown={() => startPress(item)}
              onMouseUp={cancelPress}
              onMouseLeave={cancelPress}
              onTouchStart={() => startPress(item)}
              onTouchEnd={cancelPress}
              className="w-full text-left select-none"
              aria-label={`View details for ${item.name}. Long press to remove.`}
            >
              <div
                className="aspect-square rounded-2xl border border-[#1A1A1A]/10 flex items-center justify-center relative"
                style={{ backgroundColor: item.color }}
              >
                <Shirt size={20} className="text-[#D2A679]/25" />
                {wornIds.has(item.id) && (
                  <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#1A1A1A] flex items-center justify-center">
                    <Check size={11} className="text-[#D2A679]" />
                  </div>
                )}
              </div>
            </button>
            <button onClick={() => onOpenDetail(item)} className="w-full text-left">
              <div className="flex items-start justify-between gap-1 mt-1.5">
                <div className="min-w-0">
                  <p className="text-[10px] text-[#D2A679] leading-tight" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
                    {item.name}
                  </p>
                  <p className="text-[9px] text-[#D2A679]/70 uppercase tracking-wide" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
                    {item.brand}
                  </p>
                </div>
              </div>
            </button>
            <button
              onClick={() => onToggleFavorite(item.id)}
              aria-label={isFavorite ? `Unfavorite ${item.name}` : `Favorite ${item.name}`}
              className="mt-1"
            >
              <Heart
                size={13}
                className="text-[#D2A679]"
                fill={isFavorite ? "#D2A679" : "none"}
              />
            </button>
          </div>
        );
      })}
    </div>
  );
}

function SavedBrandsList({ brands }) {
  if (brands.length === 0) {
    return (
      <p className="text-[13px] text-[#D2A679]/60 px-1" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
        No saved brands yet.
      </p>
    );
  }
  return (
    <div className="space-y-2.5">
      {brands.map((b) => (
        <div
          key={b.id}
          className="flex items-center justify-between bg-white rounded-2xl p-3.5 border border-[#1A1A1A]/8"
        >
          <div>
            <p className="text-[15px] text-[#D2A679]" style={{ fontFamily: "Georgia, serif" }}>
              {b.name}
            </p>
            <p className="text-[11px] text-[#D2A679]/70 mt-0.5" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
              {b.note}
            </p>
          </div>
          <p className="text-[10px] uppercase tracking-wide text-[#D2A679]/70 flex-shrink-0" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
            {b.pieceCount} {b.pieceCount === 1 ? "piece" : "pieces"}
          </p>
        </div>
      ))}
    </div>
  );
}

function ClosetScreen({ onSelectItem, outfit, items, cartItems, onToggleCartItem, onDeleteItem, savedOutfits, onSaveOutfitWear, onRemoveOutfit }) {
  const [tab, setTab] = useState("pieces"); // pieces | favorites | outfits | brands
  const [filter, setFilter] = useState("All");
  const [detailItem, setDetailItem] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [favoriteIds, setFavoriteIds] = useState(
    new Set(items.filter((i) => i.favorite).map((i) => i.id))
  );
  const wornIds = new Set(Object.values(outfit).filter(Boolean).map((i) => i.id));

  function toggleFavorite(id) {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const filtered = filter === "All" ? items : items.filter((i) => i.category === filter);
  const favoriteItems = items.filter((i) => favoriteIds.has(i.id));

  const tabs = [
    { id: "pieces", label: "All pieces" },
    { id: "favorites", label: "Favorites" },
    { id: "outfits", label: "Outfits" },
    { id: "brands", label: "Brands" },
  ];

  return (
    <div className="relative flex flex-col h-full bg-[#FFFFFF]">
      {detailItem && (
        <ProductDetailOverlay
          item={detailItem}
          onClose={() => setDetailItem(null)}
          onWear={(item) => {
            onSelectItem(item);
            setDetailItem(null);
          }}
          onAddToCart={onToggleCartItem}
          inCart={cartItems.some((i) => i.id === detailItem.id)}
        />
      )}
      {pendingDelete && (
        <div className="absolute inset-0 z-30 bg-[#1A1A1A]/40 flex items-center justify-center px-8">
          <div className="bg-white rounded-2xl p-5 w-full">
            <p className="text-[15px] text-[#D2A679]" style={{ fontFamily: "Georgia, serif" }}>
              Remove {pendingDelete.name}?
            </p>
            <p className="text-[12px] text-[#D2A679]/70 mt-1" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
              This takes it out of your closet for good.
            </p>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setPendingDelete(null)}
                className="flex-1 text-[11px] uppercase tracking-wide px-3 py-2.5 rounded-full border border-[#1A1A1A]/20 text-[#D2A679]"
                style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onDeleteItem(pendingDelete);
                  setPendingDelete(null);
                }}
                className="flex-1 text-[11px] uppercase tracking-wide px-3 py-2.5 rounded-full bg-[#1A1A1A] text-[#D2A679]"
                style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
      <div className="px-6 pt-7 pb-3">
        <p className="text-[10px] tracking-[0.2em] uppercase text-[#D2A679]" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
          {items.length} pieces
        </p>
        <h1 className="text-[26px] leading-none text-[#D2A679] mt-1" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
          Your closet
        </h1>
      </div>

      {/* Section tabs */}
      <div className="flex gap-2 px-6 pb-3 overflow-x-auto">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className="flex-shrink-0 text-[11px] uppercase tracking-wide px-3 py-2 rounded-full border text-center"
            style={{
              fontFamily: "Helvetica Neue, Arial, sans-serif",
              backgroundColor: tab === t.id ? "#1A1A1A" : "transparent",
              color: "#D2A679",
              borderColor: tab === t.id ? "#1A1A1A" : "#1A1A1A30",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "pieces" && (
        <div className="flex gap-2 px-6 pb-4 overflow-x-auto">
          {CLOSET_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="flex-shrink-0 text-[11px] uppercase tracking-wide px-3.5 py-1.5 rounded-full border"
              style={{
                fontFamily: "Helvetica Neue, Arial, sans-serif",
                backgroundColor: filter === f ? "#1A1A1A" : "transparent",
                color: "#D2A679",
                borderColor: filter === f ? "#1A1A1A" : "#1A1A1A30",
              }}
            >
              {f}
            </button>
          ))}
        </div>
      )}

      {tab === "pieces" && (
        <p className="px-6 pb-1 text-[10px] text-[#D2A679]/60" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
          Long press a piece to remove it
        </p>
      )}

      <div className="flex-1 overflow-y-auto px-6 pb-6 pt-1">
        {tab === "pieces" && (
          <ClosetPieceGrid
            items={filtered}
            wornIds={wornIds}
            favoriteIds={favoriteIds}
            onSelectItem={onSelectItem}
            onToggleFavorite={toggleFavorite}
            onOpenDetail={setDetailItem}
            onLongPressItem={setPendingDelete}
            emptyMessage="No pieces in this category yet."
          />
        )}
        {tab === "favorites" && (
          <ClosetPieceGrid
            items={favoriteItems}
            wornIds={wornIds}
            favoriteIds={favoriteIds}
            onSelectItem={onSelectItem}
            onToggleFavorite={toggleFavorite}
            onOpenDetail={setDetailItem}
            onLongPressItem={setPendingDelete}
            emptyMessage="Tap the heart on any piece to save it here."
          />
        )}
        {tab === "outfits" && <OutfitsList outfits={savedOutfits} onWearOutfit={onSaveOutfitWear} onRemoveOutfit={onRemoveOutfit} />}
        {tab === "brands" && <SavedBrandsList brands={SAVED_BRANDS} />}
      </div>
    </div>
  );
}

function OutfitsList({ outfits, onWearOutfit, onRemoveOutfit }) {
  if (outfits.length === 0) {
    return (
      <p className="text-[13px] text-[#D2A679]/60 px-1" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
        No saved outfits yet. Build a look on the Avatar screen and tap "Save outfit" to keep it here.
      </p>
    );
  }
  return (
    <div className="space-y-3">
      {outfits.map((o) => (
        <div key={o.id} className="relative bg-white rounded-2xl p-3.5 border border-[#1A1A1A]/8">
          <button
            onClick={() => onRemoveOutfit(o)}
            aria-label={`Remove ${o.name}`}
            className="absolute top-3 right-3 text-[#D2A679]/60"
          >
            <X size={15} />
          </button>
          <button onClick={() => onWearOutfit(o)} className="w-full text-left pr-6">
            <p className="text-[15px] text-[#D2A679]" style={{ fontFamily: "Georgia, serif" }}>
              {o.name}
            </p>
            <div className="flex gap-2 mt-2.5">
              {o.pieces.map((p) => (
                <div
                  key={p.id}
                  className="w-10 h-10 rounded-lg border border-[#1A1A1A]/10 flex-shrink-0"
                  style={{ backgroundColor: p.color }}
                />
              ))}
            </div>
            <p className="text-[10px] uppercase tracking-wide text-[#D2A679]/60 mt-2" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
              Tap to wear
            </p>
          </button>
        </div>
      ))}
    </div>
  );
}


function Toggle({ on, onChange }) {
  return (
    <button
      onClick={onChange}
      aria-pressed={on}
      className="w-10 h-6 rounded-full relative flex-shrink-0 transition-colors"
      style={{ backgroundColor: on ? "#D2A679" : "#E8E2D8" }}
    >
      <span
        className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all"
        style={{ left: on ? "18px" : "2px" }}
      />
    </button>
  );
}

function SettingsRow({ label, sublabel, onClick, right }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-between py-3.5 border-b border-[#1A1A1A]/6 last:border-0 text-left"
    >
      <div>
        <p className="text-[13px] text-[#D2A679]" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
          {label}
        </p>
        {sublabel && (
          <p className="text-[11px] text-[#D2A679]/60 mt-0.5" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
            {sublabel}
          </p>
        )}
      </div>
      {right ?? <ChevronRight size={16} className="text-[#D2A679]/50" />}
    </button>
  );
}

function SettingsSection({ title, children }) {
  return (
    <div className="px-6 pt-5">
      <p className="text-[10px] tracking-[0.15em] uppercase text-[#D2A679]/70 mb-1" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
        {title}
      </p>
      <div>{children}</div>
    </div>
  );
}

function SettingsScreen() {
  const [pushOn, setPushOn] = useState(true);
  const [emailOn, setEmailOn] = useState(false);
  const [units, setUnits] = useState("US");
  const [privateProfile, setPrivateProfile] = useState(true);

  return (
    <div className="flex flex-col h-full bg-[#FFFFFF] overflow-y-auto">
      <div className="px-6 pt-7 pb-2">
        <p className="text-[10px] tracking-[0.2em] uppercase text-[#D2A679]" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
          Account
        </p>
        <h1 className="text-[26px] leading-none text-[#D2A679] mt-1" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
          Settings
        </h1>
      </div>

      <SettingsSection title="Profile">
        <SettingsRow label="Name" sublabel="Jordan Avery" />
        <SettingsRow label="Avatar body type" sublabel="Adjust height, build, skin tone" />
      </SettingsSection>

      <SettingsSection title="Notifications">
        <SettingsRow
          label="Push notifications"
          sublabel="New looks, price drops, reminders"
          right={<Toggle on={pushOn} onChange={() => setPushOn((v) => !v)} />}
        />
        <SettingsRow
          label="Email updates"
          sublabel="Weekly styling digest"
          right={<Toggle on={emailOn} onChange={() => setEmailOn((v) => !v)} />}
        />
      </SettingsSection>

      <SettingsSection title="Subscription">
        <SettingsRow label="Plan" sublabel="Free — unlimited search & shop" />
        <SettingsRow label="Upgrade to Premium" sublabel="Unlimited uploads, styling tools" />
      </SettingsSection>

      <SettingsSection title="Account">
        <SettingsRow label="Email" sublabel="jordan.avery@email.com" />
        <SettingsRow label="Change password" />
        <SettingsRow label="Log out" />
      </SettingsSection>

      <SettingsSection title="Preferences">
        <SettingsRow
          label="Measurement units"
          sublabel={units === "US" ? "US (in, lb)" : "Metric (cm, kg)"}
          right={
            <button
              onClick={() => setUnits((u) => (u === "US" ? "Metric" : "US"))}
              className="text-[11px] uppercase tracking-wide px-3 py-1.5 rounded-full border border-[#1A1A1A]/15 text-[#D2A679]"
              style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
            >
              {units}
            </button>
          }
        />
        <SettingsRow
          label="Private profile"
          sublabel="Hide your closet from other users"
          right={<Toggle on={privateProfile} onChange={() => setPrivateProfile((v) => !v)} />}
        />
      </SettingsSection>

      <div className="h-6" />
    </div>
  );
}

function ClosetIcon({ size = 18, className = "", strokeWidth = 1.8 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {/* Outer frame */}
      <rect x="3" y="2" width="18" height="20" rx="1.5" />
      {/* Center seam between the two doors */}
      <line x1="12" y1="2" x2="12" y2="22" />
      {/* Door handles */}
      <line x1="10" y1="12" x2="10" y2="14" />
      <line x1="14" y1="12" x2="14" y2="14" />
    </svg>
  );
}

function BottomNav({ screen, setScreen }) {
  const items = [
    { id: "closet", label: "Closet", icon: ClosetIcon },
    { id: "avatar", label: "Avatar", icon: User },
    { id: "search", label: "Search", icon: Search },
    { id: "settings", label: "Settings", icon: Settings },
  ];
  return (
    <div className="flex items-center justify-center gap-6 pb-6 pt-2 border-t border-[#1A1A1A]/8">
      {items.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setScreen(id)}
          className="flex flex-col items-center gap-1"
        >
          <Icon
            size={18}
            className={screen === id ? "text-[#D2A679]" : "text-[#D2A679]"}
            strokeWidth={screen === id ? 2.4 : 1.8}
          />
          <span
            className="text-[9px] uppercase tracking-wide"
            style={{
              fontFamily: "Helvetica Neue, Arial, sans-serif",
              color: screen === id ? "#D2A679" : "#D2A679",
            }}
          >
            {label}
          </span>
        </button>
      ))}
    </div>
  );
}

export default function AvatarPrototype() {
  const [rotation, setRotation] = useState(0);
  const [screen, setScreen] = useState("avatar"); // avatar | search | closet | settings | cart
  const [outfit, setOutfit] = useState(DEFAULT_OUTFIT);
  const [justAddedLabel, setJustAddedLabel] = useState(null);
  const [closetItems, setClosetItems] = useState(CLOSET_ITEMS);
  const [cartItems, setCartItems] = useState([]);
  const [savedOutfits, setSavedOutfits] = useState([]);
  const dragState = useRef({ dragging: false, startX: 0, startRotation: 0 });

  function handlePointerDown(e) {
    dragState.current = {
      dragging: true,
      startX: e.clientX ?? e.touches?.[0]?.clientX ?? 0,
      startRotation: rotation,
    };
  }
  function handlePointerMove(e) {
    if (!dragState.current.dragging) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const delta = x - dragState.current.startX;
    setRotation(dragState.current.startRotation + delta * 0.6);
  }
  function handlePointerUp() {
    dragState.current.dragging = false;
  }

  // Equip an item (from Search or Closet) into its body slot.
  // A dress replaces both Top and Bottom; a Top/Bottom clears any worn Dress.
  // Categories with no avatar slot (e.g. Outerwear) are accepted into the closet
  // but don't change what's rendered on the avatar yet.
  function equipItem(item) {
    const equipableSlots = ["Top", "Bottom", "Shoes", "Dress"];
    if (!equipableSlots.includes(item.category)) {
      setJustAddedLabel(`${item.name} saved`);
      setTimeout(() => setJustAddedLabel(null), 2200);
      return;
    }
    setOutfit((prev) => {
      const next = { ...prev };
      if (item.category === "Dress") {
        next.Dress = item;
        next.Top = null;
        next.Bottom = null;
      } else {
        next.Dress = null;
        next[item.category] = item;
      }
      return next;
    });
    setJustAddedLabel(`Wearing ${item.name}`);
    setScreen("avatar");
    setTimeout(() => setJustAddedLabel(null), 2200);
  }

  function handleTryOn(item) {
    equipItem(item);
  }

  function handleSelectClosetItem(item) {
    equipItem(item);
  }

  // Adds a product found in Search into the actual closet, if it isn't already there.
  function handleAddToCloset(product) {
    setClosetItems((prev) => {
      if (prev.some((i) => i.id === product.id)) return prev;
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          category: product.category,
          color: product.color,
          worn: false,
          brand: product.brand,
          favorite: false,
          price: product.price,
          sizes: product.sizes,
          description: product.description,
        },
      ];
    });
  }

  function toggleCartItem(item) {
    setCartItems((prev) =>
      prev.some((i) => i.id === item.id) ? prev.filter((i) => i.id !== item.id) : [...prev, item]
    );
  }

  // Removes a piece from the closet entirely (long-press to trigger from the grid).
  // If the removed piece is currently worn, it's also taken off the avatar.
  function handleDeleteClosetItem(item) {
    setClosetItems((prev) => prev.filter((i) => i.id !== item.id));
    setOutfit((prev) => {
      const next = { ...prev };
      for (const slot of Object.keys(next)) {
        if (next[slot]?.id === item.id) next[slot] = null;
      }
      return next;
    });
  }

  // Saves the avatar's current outfit (Top/Bottom/Shoes or Dress) as a named look.
  function handleSaveOutfit(name) {
    const pieces = ["Dress", "Top", "Bottom", "Shoes"]
      .map((slot) => outfit[slot])
      .filter(Boolean);
    if (pieces.length === 0) return;
    setSavedOutfits((prev) => [
      ...prev,
      { id: `outfit-${Date.now()}`, name: name || `Look ${prev.length + 1}`, pieces },
    ]);
  }

  // Puts a saved outfit's pieces back onto the avatar.
  function handleWearOutfit(savedOutfit) {
    setOutfit((prev) => {
      const next = { ...prev, Top: null, Bottom: null, Shoes: null, Dress: null };
      for (const piece of savedOutfit.pieces) {
        if (piece.category === "Dress") {
          next.Dress = piece;
        } else {
          next[piece.category] = piece;
        }
      }
      return next;
    });
    setScreen("avatar");
  }

  // Deletes a saved outfit set. Does not affect the pieces themselves or what's currently worn.
  function handleRemoveOutfit(savedOutfit) {
    setSavedOutfits((prev) => prev.filter((o) => o.id !== savedOutfit.id));
  }

  if (screen === "search") {
    return (
      <div className="w-full h-[700px] max-w-sm mx-auto rounded-[2.5rem] overflow-hidden border-8 border-[#1A1A1A] shadow-2xl bg-[#FFFFFF] flex flex-col">
        <div className="flex-1 overflow-hidden">
          <SearchScreen
            onTryOn={handleTryOn}
            onAddToCloset={handleAddToCloset}
            onBack={() => setScreen("avatar")}
            cartItems={cartItems}
            onToggleCartItem={toggleCartItem}
          />
        </div>
        <BottomNav screen={screen} setScreen={setScreen} />
      </div>
    );
  }

  if (screen === "cart") {
    return (
      <div className="w-full h-[700px] max-w-sm mx-auto rounded-[2.5rem] overflow-hidden border-8 border-[#1A1A1A] shadow-2xl bg-[#FFFFFF] flex flex-col">
        <div className="flex-1 overflow-hidden">
          <CartScreen cartItems={cartItems} onToggleCartItem={toggleCartItem} onBack={() => setScreen("avatar")} />
        </div>
        <BottomNav screen={screen} setScreen={setScreen} />
      </div>
    );
  }

  if (screen === "closet") {
    return (
      <div className="w-full h-[700px] max-w-sm mx-auto rounded-[2.5rem] overflow-hidden border-8 border-[#1A1A1A] shadow-2xl bg-[#FFFFFF] flex flex-col select-none">
        <div className="flex-1 overflow-hidden">
          <ClosetScreen
            onSelectItem={handleSelectClosetItem}
            outfit={outfit}
            items={closetItems}
            cartItems={cartItems}
            onToggleCartItem={toggleCartItem}
            onDeleteItem={handleDeleteClosetItem}
            savedOutfits={savedOutfits}
            onSaveOutfitWear={handleWearOutfit}
            onRemoveOutfit={handleRemoveOutfit}
          />
        </div>
        <BottomNav screen={screen} setScreen={setScreen} />
      </div>
    );
  }

  if (screen === "settings") {
    return (
      <div className="w-full h-[700px] max-w-sm mx-auto rounded-[2.5rem] overflow-hidden border-8 border-[#1A1A1A] shadow-2xl bg-[#FFFFFF] flex flex-col select-none">
        <div className="flex-1 overflow-hidden">
          <SettingsScreen />
        </div>
        <BottomNav screen={screen} setScreen={setScreen} />
      </div>
    );
  }

  return (
    <div className="w-full h-[700px] max-w-sm mx-auto rounded-[2.5rem] overflow-hidden border-8 border-[#1A1A1A] shadow-2xl bg-[#FFFFFF] flex flex-col select-none">
      {/* Header */}
      <div className="flex items-center justify-between px-6 pt-7 pb-3">
        <div>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#D2A679]" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
            Your closet
          </p>
          <h1 className="text-[26px] leading-none text-[#D2A679] mt-1" style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}>
            Your look
          </h1>
        </div>
        <button
          onClick={() => setScreen("cart")}
          aria-label="Cart"
          className="w-10 h-10 rounded-full bg-[#1A1A1A] flex items-center justify-center relative"
        >
          <ShoppingCart size={16} className="text-[#D2A679]" />
          {cartItems.length > 0 && (
            <span
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF4D2E] text-[#D2A679] text-[9px] flex items-center justify-center"
              style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
            >
              {cartItems.length}
            </span>
          )}
        </button>
      </div>

      {/* Avatar stage with vertical pieces rail */}
      <div className="flex-1 flex min-h-0">
        {/* Pieces rail — reflects what's actually worn right now */}
        <div className="w-16 flex-shrink-0 flex flex-col items-center gap-2.5 pt-2 pl-3 overflow-y-auto">
          {["Dress", "Top", "Bottom", "Shoes"]
            .filter((slot) => outfit[slot])
            .map((slot) => {
              const item = outfit[slot];
              return (
                <div key={slot} className="flex-shrink-0 w-11 text-center">
                  <button
                    onClick={() => setOutfit((prev) => ({ ...prev, [slot]: null }))}
                    aria-label={`Remove ${item.name}`}
                    className="w-11 h-11 rounded-xl border border-[#1A1A1A]/10 flex items-center justify-center relative"
                    style={{ backgroundColor: item.color }}
                  >
                    <Shirt size={13} className="text-[#D2A679]/30" />
                  </button>
                  <p
                    className="text-[8px] mt-1 leading-tight text-[#D2A679]"
                    style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
                  >
                    {item.name}
                  </p>
                </div>
              );
            })}
          <button
            onClick={() => setScreen("search")}
            aria-label="Add a piece"
            className="flex-shrink-0 w-11 h-11 rounded-xl border border-dashed border-[#1A1A1A]/25 flex items-center justify-center text-[#D2A679] text-[15px]"
          >
            +
          </button>
        </div>

        {/* Avatar */}
        <div
          className="flex-1 relative flex items-center justify-center cursor-grab active:cursor-grabbing pr-16"
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerUp}
        >
          <div className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-px bg-[#1A1A1A]/8" />
          <svg viewBox="0 0 300 440" className="w-64 h-auto drop-shadow-xl">
            <AvatarFigure rotation={rotation} outfit={outfit} />
          </svg>

          <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2 text-[#D2A679]">
            <RotateCw size={13} className="text-[#D2A679]" />
            <span className="text-[10px] tracking-[0.15em] uppercase" style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}>
              Drag to rotate
            </span>
          </div>

          {justAddedLabel && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#1A1A1A] text-[#D2A679] text-[11px] uppercase tracking-wide px-4 py-2 rounded-full whitespace-nowrap">
              {justAddedLabel}
            </div>
          )}
        </div>
      </div>

      {(outfit.Top || outfit.Bottom || outfit.Shoes || outfit.Dress) && (
        <div className="px-6 pb-3">
          <button
            onClick={() => {
              handleSaveOutfit(`Look ${savedOutfits.length + 1}`);
              setJustAddedLabel("Outfit saved");
              setTimeout(() => setJustAddedLabel(null), 2200);
            }}
            className="w-full text-[11px] uppercase tracking-wide px-4 py-2.5 rounded-full border border-[#1A1A1A]/20 text-[#D2A679]"
            style={{ fontFamily: "Helvetica Neue, Arial, sans-serif" }}
          >
            Save outfit
          </button>
        </div>
      )}

      <BottomNav screen={screen} setScreen={setScreen} />
    </div>
  );
}
