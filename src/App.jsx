import { useState, useEffect } from "react";
import "./App.css";
import heroBanner from "./assets/hero-banner.png";
import logo from "./assets/logo.png";
import photo0 from "./assets/IMG_20260822_012002_438.jpg";
import photo1 from "./assets/IMG_20260822_012242_620.jpg";
import photo2 from "./assets/IMG_20260822_012326_499.jpg";
import photo3 from "./assets/IMG_20260822_012551_933.jpg";
import photo4 from "./assets/IMG_20260822_012754_809.jpg";
import photo5 from "./assets/IMG_20260907_231037_087.jpg";
import photo6 from "./assets/IMG_20260907_231433_798.jpg";
import photo7 from "./assets/IMG_20260907_232134_605.jpg";
import photo8 from "./assets/IMG_20260910_215645_396.jpg";
import photo9 from "./assets/IMG_20260910_215846_930.jpg";
import photo10 from "./assets/IMG_20260910_215851_642.jpg";
import photo11 from "./assets/IMG_20260910_215902_683.jpg";
const newArrivals = [
  {
    name: "White Whisper",
    price: 50,
    image: photo0
  },
  {
    name: "Red Reverie",
    price: 94,
    image: photo1
  },
  {
    name: "Tulip Carnival",
    price: 69,
    image: photo2
  },
  {
    name: "Blush Serenity",
    price: 72,
    image: photo3
  }
];



const clientsChoice = [
  {
    name: "Skyline Bloom",
    price: 99,
    image: photo4
  },
  {
    name: "Lily Grace",
    price: 73,
    image: photo5
  },
  {
    name: "Floral Flirt",
    price: 69,
    image: photo6
  },
  {
    name: "Color Crush",
    price: 110,
    image: photo7
  }
];



const onSaleProducts = [
  {
    name: "Elegant Rose",
    price: 80,
    image: photo8
  },
  {
    name: "Pink Beauty",
    price: 75,
    image: photo9
  },
  {
    name: "Garden Bouquet",
    price: 90,
    image: photo10
  },
  {
    name: "Luxury Flowers",
    price: 100,
    image: photo11
  }
];



const customerReviews = [
  {
    name: "Customer 1",
    text:
      "هذي أول مرة أكتب تقييم لمتجر، لكن شهادة حق تنقال. كان عندي طلب مستعجل وتواصلت مع أكثر من محل، وما وقف معي وبيض وجهي إلا بتلة. رغم إني زبونة جديدة، شفت منهم احترافية وضبط وسرعة متناهية في العمل. يخليك كعميل تشتري وأنت مرتاح وواثق أنهم بيسوون اللي في بالك وأحسن."
  },

  {
    name: "Customer 2",
    text:
      "شغلهم جميل ومرتب وخدماتهم ممتازة، الله يبارك لهم. أضافوا تغريسات جميلة مجانية خلت الباقة أحلى. وأحلى إضافة الكيسة اللي يحطون فيها الباقة، أول مرة أشوفها، وأسهل في حمل الباقة وأرتب."
  },

  {
    name: "Customer 3",
    text:
      "مو أول تعامل معي، لكن قسم بالله فوق التقييم. الورد يفتح النفس. سعر مناسب، أسرع توصيل، موثوقية وأمانة. دائمًا في مناسباتي."
  }
];

function Cart({ cart, removeFromCart, updateQuantity }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return <div className="cart-box"><h3>Your Cart</h3>{!cart.length && <p>Cart is empty</p>}
    {cart.map((item,index) => <div className="cart-item" key={item.name}>
      <img className="cart-product-image" src={item.image} alt={item.name}/>
      <div className="cart-product-info"><strong>{item.name}</strong><p>${item.price} × {item.quantity}</p></div>
      <div className="quantity-controls"><button aria-label="Decrease quantity" onClick={()=>updateQuantity(index,item.quantity-1)}>−</button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={()=>updateQuantity(index,item.quantity+1)}>+</button></div>
      <button className="remove-btn" onClick={()=>removeFromCart(index)}>Remove</button></div>)}
    <h4>Total: ${total}</h4><button className="checkout-btn" disabled={!cart.length} onClick={()=>window.location.hash='/checkout'}>Continue to Checkout</button></div>;
}
function Checkout({cart}) {
  const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  if (!cart.length) return <p>Your cart is empty. <a href="#/shop">Shop now</a></p>;
  function submit(e) {
    e.preventDefault(); const data=new FormData(e.currentTarget);
    const message=['Hello Patla! I would like to order:',...cart.map(item=>`${item.name} × ${item.quantity} = $${item.price*item.quantity}`),`Subtotal: $${total}`,`Name: ${data.get('name')}`,`Phone: ${data.get('phone')}`,`Address: ${data.get('address')}`,`Gift message: ${data.get('gift') || 'None'}`, 'Please confirm availability, delivery fees and final total.'].join('\n');
    window.open('https://wa.me/966536236522?text='+encodeURIComponent(message),'_blank','noopener,noreferrer');
  }
  return <form className="order-form" onSubmit={submit}><h1>Checkout</h1><p>Subtotal: ${total}. Delivery fees are confirmed by the store.</p><label>Name<input name="name" required maxLength={100} autoComplete="name"/></label><label>Phone<input name="phone" type="tel" required autoComplete="tel"/></label><label>Delivery address<textarea name="address" required maxLength={500}/></label><label>Gift message (optional)<textarea name="gift" maxLength={300}/></label><button className="checkout-btn">Send Order via WhatsApp</button><p>Sending a message does not confirm an order or payment.</p></form>;
}
const groups = [
  {title: "New Arrivals", path: "/new", products: newArrivals},
  {title: "Client's Choice", path: "/choice", products: clientsChoice},
  {title: "On Sale", path: "/sale", products: onSaleProducts}
];
const allProducts = groups.flatMap(group => group.products);
const productPath = product => "/product/" + encodeURIComponent(product.name);
const categories = [["All Bouquets", "/shop"], ["Mixed Blooms", "/mixed"], ["Mono Stems", "/mono"], ["On Sale", "/sale"]];
const navigation = [["Home", "/"], ["Shop", "/shop"], ["Categories", "/categories"], ["Delivery", "/delivery"], ["About Us", "/about"], ["Contact", "/contact"]];
function ProductCard({product, addToCart}) {
  return <div className="product-card">
    <a className="product-image-box" href={"#" + productPath(product)}><img src={product.image} alt={product.name} className="product-image" /></a>
    <div className="product-details"><a href={"#" + productPath(product)}>{product.name}</a><span>${product.price}</span></div>
    <button className="add-cart-btn" onClick={() => addToCart(product)}>Add to Cart</button>
  </div>;
}
function ProductSection({title, products, addToCart, path}) {
  return <section className="products-section"><div className="section-title"><h2>{title}</h2>{path && <button onClick={() => {window.location.hash = path;}}>View All →</button>}</div><div className="products-grid">{products.map(product => <ProductCard key={product.name} product={product} addToCart={addToCart}/>)}</div></section>;
}
// Suggested classifications: confirm with the shop before publishing.
const monoNames = ['White Whisper','Red Reverie','Blush Serenity','Skyline Bloom','Color Crush'];
function Catalog({title,products,addToCart}) {
  const [query,setQuery]=useState(''); const [sort,setSort]=useState('default');
  const filtered=products.filter(p=>p.name.toLowerCase().includes(query.trim().toLowerCase()));
  if(sort==='low') filtered.sort((a,b)=>a.price-b.price);
  if(sort==='high') filtered.sort((a,b)=>b.price-a.price);
  if(sort==='name') filtered.sort((a,b)=>a.name.localeCompare(b.name));
  return <><div className="catalog-controls"><input aria-label="Search bouquets" placeholder="Search bouquets..." value={query} onChange={e=>setQuery(e.target.value)}/><select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option value="default">Recommended</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name A–Z</option></select><span>{filtered.length} products</span></div>{filtered.length ? <ProductSection title={title} products={filtered} addToCart={addToCart}/> : <p>No matching bouquets.</p>}</>;
}
function ProductDetail({product,addToCart}) {
  const [quantity,setQuantity]=useState(1);
  return <section className="patla-page"><a href="#/shop">← Back to Shop</a><div className="product-page"><img src={product.image} alt={product.name}/><div><h1>{product.name}</h1><p>${product.price}</p><p>A floral arrangement for gifting and special occasions. Contact us to confirm flower availability and customization.</p><label>Quantity <input className="detail-quantity" type="number" min="1" max="99" value={quantity} onChange={e=>setQuantity(Math.max(1,Math.min(99,Math.floor(Number(e.target.value)||1))))}/></label><button className="add-cart-btn" onClick={()=>addToCart(product,quantity)}>Add to Cart</button><p><a href="#/cart">View Cart</a></p></div></div></section>;
}
function loadCart(){try {const saved=JSON.parse(localStorage.getItem('patla-cart-v1')||'[]');return allProducts.flatMap(p=>{const item=saved.find(x=>x.name===p.name);return item && Number.isInteger(item.quantity)&&item.quantity>0 ? [{...p,quantity:Math.min(99,item.quantity)}]:[];});}catch{return [];}}
function App() {
  const [route, setRoute] = useState(() => window.location.hash.slice(1) || "/");
  const [cart, setCart] = useState(loadCart);
  const [notice,setNotice]=useState("");
  useEffect(()=>{try{localStorage.setItem("patla-cart-v1",JSON.stringify(cart.map(({name,quantity})=>({name,quantity}))));}catch{/* storage unavailable */}},[cart]);
  useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(""),2500);return ()=>clearTimeout(timer);},[notice]);
  useEffect(() => {
    const change = () => {setRoute(window.location.hash.slice(1) || "/"); window.scrollTo(0, 0);};
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const addToCart = (product,quantity=1) => {setCart(old => old.some(item => item.name === product.name) ? old.map(item => item.name === product.name ? {...item, quantity: Math.min(99,item.quantity + quantity)} : item) : [...old, {...product, quantity}]);setNotice(product.name + ' added to cart');};
  const removeFromCart = index => setCart(old => old.filter((_, i) => i !== index));
  const updateQuantity = (index, quantity) => setCart(old => quantity <= 0 ? old.filter((_, i) => i !== index) : old.map((item, i) => i === index ? {...item, quantity: Math.min(99,quantity)} : item));
  const group = groups.find(g => g.path === route);
  const product = allProducts.find(p => productPath(p) === route);
  const section = (title, products) => <Catalog key={route} title={title} products={products} addToCart={addToCart}/>;
  let page;
  if (route === "/") page = <><section className="hero-section" style={{backgroundImage: `url(${heroBanner})`}} />{groups.map(g => <ProductSection key={g.path} {...g} addToCart={addToCart}/>)}<section className="reviews-section"><div className="section-title"><h2>What Customers Say</h2></div><div className="reviews-grid">{customerReviews.map(c => <div className="review-card" key={c.name}><h3>{c.name}</h3><p>{c.text}</p></div>)}</div></section></>;
  else if (group) page = section(group.title, group.products);
  else if (route === "/shop") page = section("All Bouquets", allProducts);
  else if (route === "/categories") page = <section className="patla-page"><h1>Categories</h1><div className="category-links">{categories.map(([label,path]) => <a key={path} href={"#"+path}>{label}</a>)}{groups.slice(0,2).map(g => <a key={g.path} href={"#"+g.path}>{g.title}</a>)}</div></section>;
  else if (route === "/mixed" || route === "/mono") page = section(route === "/mixed" ? "Mixed Blooms" : "Mono Stems",allProducts.filter(p=>monoNames.includes(p.name)===(route==='/mono')));
  else if (product) page = <ProductDetail key={product.name} product={product} addToCart={addToCart}/>;
  else if (route === "/checkout") page = <section className="patla-page"><Checkout cart={cart}/></section>;
  else if (route === "/refund" || route === "/terms") page = <section className="patla-page"><h1>{route==='/refund'?'Refund Policy':'Terms & Conditions'}</h1><p>Please contact Patla for the current store policy before placing an order.</p><a href="https://wa.me/966536236522">Contact Patla</a></section>;
  else if (route === "/cart") page = <section className="patla-page cart-page"><Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity}/><a href="#/shop">Continue Shopping</a></section>;
  else if (route === "/delivery") page = <section className="patla-page"><h1>Delivery</h1><p>Contact Patla to confirm delivery availability, fees and timing in Riyadh.</p><a href="https://wa.me/966536236522">Ask via WhatsApp</a></section>;
  else if (route === "/about") page = <section className="patla-page"><h1>About Us</h1><p>Fresh flowers and beautiful bouquets made with love and care.</p><a href="#/shop">Explore our bouquets</a></section>;
  else if (route === "/contact") page = <section className="patla-page"><h1>Contact</h1><p>Riyadh</p><a href="https://wa.me/966536236522">WhatsApp: +966 53 623 6522</a></section>;
  else page = <section className="patla-page"><h1>Page not found</h1><a href="#/">Return Home</a></section>;
  return <div className="website"><aside className="sidebar"><div className="sidebar-logo-container"><a href="#/"><img src={logo} className="sidebar-logo-image" alt="Patla Logo"/></a></div><div className="categories"><p className="categories-title">CATEGORIES</p>{categories.map(([label,path]) => <button key={path} onClick={() => {window.location.hash = path;}}>{label}</button>)}</div></aside><main className="main-content"><header className="main-header"><a href="#/"><img src={logo} className="header-logo" alt="Patla Logo"/></a><nav className="navigation">{navigation.map(([label,path]) => <a key={path} href={"#"+path} aria-current={route === path ? "page" : undefined}>{label}</a>)}</nav><button className="cart-button" onClick={() => {window.location.hash = "/cart";}}>🛒 Cart ({cart.reduce((n,item) => n + item.quantity,0)})</button></header>{notice && <div className="cart-notice" role="status">{notice}</div>}{page}
<footer className="footer">


          <div className="footer-column brand-footer">


            <img

              src={logo}

              className="footer-logo"

              alt="Patla Logo"

            />



            <p>

              Fresh flowers and beautiful bouquets
              made with love and care.

            </p>




            <div className="footer-contact">


              <span>
                WhatsApp: +966 53 623 6522
              </span>


              <span>
                Riyadh
              </span>


            </div>



          </div>







          <div className="footer-column">


            <h4>
              CATEGORIES
            </h4>


            <a href="#/shop">All Bouquets</a>


            <a href="#/mixed">Mixed Blooms</a>


            <a href="#/mono">Mono Stems</a>


            <a href="#/sale">On Sale</a>



          </div>







          <div className="footer-column">


            <h4>
              FOLLOW US
            </h4>




            <a
              href="https://www.instagram.com/gift_krom?stkn=OWd3Y3l4bnVyMHU1"
              target="_blank" rel="noopener noreferrer"
            >
              Instagram
            </a>




            <a
              href="https://www.snapchat.com/add/kro23n"
              target="_blank" rel="noopener noreferrer"
            >
              Snapchat
            </a>





            <a
              href="https://maps.app.goo.gl/ZbJHz68vwrmMC75F9?g_st=ic"
              target="_blank" rel="noopener noreferrer"
            >
              Google Maps
            </a>



          </div>






          <div className="footer-column">


            <h4>
              COMPANY
            </h4>


            <a href="#/">Home</a>


            <a href="#/delivery">Delivery</a>


            <a href="#/about">About Us</a>


            <a href="#/contact">Contact</a>



          </div>



        </footer>





        <div className="footer-bottom">


          <span>
            <a href="#/refund">Refund Policy</a> &nbsp; | &nbsp; <a href="#/terms">Terms & Conditions</a>
          </span>


          <span>
            © 2026 Patla
          </span>


        </div>





      
</main></div>;
}
export default App;
