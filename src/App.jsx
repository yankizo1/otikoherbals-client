import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedPackage, setSelectedPackage] = useState("");

  const packages = [
    ["2 Bottles", "1 Month Dosage", "GHS 790"],
    ["4 Bottles", "2 Months Dosage", "GHS 1,390"],
    ["6 Bottles", "3 Months Dosage", "GHS 2,100"],
  
  ];

  const startOrder = (pkg) => {
    setSelectedPackage(`${pkg[0]} / ${pkg[1]} — ${pkg[2]}`);
    setPage("order");
    window.scrollTo(0, 0);
  };

  if (page === "thankyou") {
    return (
      <div style={pageStyle}>
        <h1 style={{ color: "green" }}>Thank You for Dealing With Us!</h1>
        <p>Your order has been received successfully.</p>
        <button onClick={() => setPage("home")} style={buttonStyle}>
          Back to Home Page
        </button>
      </div>
    );
  }

  if (page === "order") {
    return (
      <div style={pageStyle}>
        <h1>Complete Your Order</h1>
        <p style={{ color: "green", fontWeight: "bold" }}>{selectedPackage}</p>

        <form
          name="moriphyl-order"
          method="POST"
          data-netlify="true"
          onSubmit={() => setTimeout(() => setPage("thankyou"), 500)}
        >
          <input type="hidden" name="form-name" value="moriphyl-order" />
          <input type="hidden" name="selected_package" value={selectedPackage} />

          <input name="full_name" required placeholder="Full Name" style={inputStyle} />
          <input name="phone_number" required placeholder="Phone Number" style={inputStyle} />
          <input name="whatsapp_number" required placeholder="WhatsApp Number" style={inputStyle} />
          <input name="delivery_address" required placeholder="Delivery Address / Location" style={inputStyle} />
          <input name="quantity" required type="number" placeholder="Quantity" style={inputStyle} />

          <button type="submit" style={buttonStyle}>
            Submit Order
          </button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Arial", textAlign: "center" }}>
      {/* MAIN HEADLINE SECTION */}
      <section style={{ background: "#fff", padding: "45px 20px" }}>
        <h1 style={greenHeadline}>Stop paying ridiculous prices for herbs that should be affordable. The only reason they cost more is because marketers keep adding their greedy markup. Today, you get the real deal: 6 packs for the price of 6</h1>
        <h1 style={redHeadline}>Negative to HIV/AIDS in 3 Months with only 6 Bottles of Moriphyll capsules
This Capsule will Clear your Viral load and Restore your CD4 Level Naturally in 3 months or less depending on your viral load!</h1>
        <p style={greenText}>Quality
Our capsule are crafted with 100% certified organic ingredients, carefully selected for their quality and potency .
Fast & Effective Results
Our unique blend of organic herbs is formulated to support your body’s natural defense system. It helps strengthen immunity, promote deep internal cleansing, and assist the body in flushing out virus from areas such as the lymph nodes, gut, and overall system—helping you fully conquer HIV in 3 months or less</p>
      </section>

      {/* CERTIFICATION LOGOS */}
      <section style={{ background: "#fff", padding: "25px 20px" }}>
        <img
          src="/images/logo.jpeg"
          alt="Certification Logos"
          style={{
            width: "100%",
            maxWidth: "900px",
            height: "auto",
            display: "block",
            margin: "0 auto",
          }}
        />
      </section>

      {/* CLIENT SALES TEXT */}
      <section style={{ background: "#8B1E1E", color: "#fff", padding: "35px 20px" }}>
        <h2>Stop paying ridiculous prices for herbs that should be affordable. The only reason they cost more is because marketers keep adding their greedy markup. Today, you get the real deal: 8 packs for the price of 6</h2>
        <p style={{ maxWidth: "850px", margin: "auto", lineHeight: "1.7" }}>
          Quality 
Our capsule are crafted with 100% certified organic ingredients, carefully selected for their quality and potency .
Fast & Effective Results
Our unique blend of organic herbs is formulated to support your body’s natural defense system. It helps strengthen immunity, promote deep internal cleansing, and assist the body in flushing out virus from areas such as the lymph nodes, gut, and overall system—helping you fully conquer HIV in 3 months or less
        </p>
      </section>

      {/* VIDEO TESTIMONIALS */}
      <section style={{ background: "#111", color: "#fff", padding: "40px 20px" }}>
        <h2>Video Testimonials</h2>
        <video controls style={videoStyle}>
          <source src="/videos/video1.mp4" type="video/mp4" />
        </video>
        <video controls style={videoStyle}>
          <source src="/videos/video2.mp4" type="video/mp4" />
        </video>
      </section>

      {/* TESTIMONY SECTION */}
      <section style={{ background: "#eef1e6", padding: "40px 20px" }}>
        <h1 style={{ color: "green", fontSize: "42px", marginBottom: "30px" }}>
          Testimony
        </h1>

        <div style={flexWrap}>
          {[
            ["After Using Moriphyll Gold for 4 months", "test1.jpeg"],
            ["After Using Moriphyll Gold for less than 2 months", "test2.jpeg"],
            ["After Using Moriphyll Gold for 2 months", "test3.jpeg"],
          ].map(([title, img]) => (
            <div key={img} style={testimonyCard}>
              <h3>{title}</h3>
              <img src={`/images/${img}`} alt={title} style={{ width: "100%" }} />
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCT CLAIM SECTION */}
      <section style={{ background: "#fff", padding: "35px 20px" }}>
        <h2 style={{ color: "green", fontSize: "30px" }}>
          Negative to HIV/AIDS in 3 Months with only 6 Bottles of Moriphyll capsules
This Capsule will Clear your Viral load and Restore your CD4 Level Naturally in 3 months or less depending on your viral load!
        </h2>
        <p style={{ maxWidth: "850px", margin: "auto", lineHeight: "1.7" }}>
          Quality
Our capsule are crafted with 100% certified organic ingredients, carefully selected for their quality and potency .
Fast & Effective Results
Our unique blend of organic herbs is formulated to support your body’s natural defense system. It helps strengthen immunity, promote deep internal cleansing, and assist the body in flushing out virus from areas such as the lymph nodes, gut, and overall system—helping you fully conquer HIV in 3 months or less
        </p>
      </section>

      {/* PRODUCT PACKAGES */}
      <section style={{ background: "#f7f7f7", padding: "40px 20px" }}>
        <h2>Available Packages</h2>

        <div style={flexWrap}>
          {packages.map((pkg, i) => (
            <div key={i} style={productCard}>
              <img
                src="/images/moriphyll-gold-viral-crusher.jpeg"
                alt="Moriphyl Gold"
                style={{ width: "100%", borderRadius: "8px" }}
              />

              <h3 style={{ color: "green" }}>{pkg[0]}</h3>
              <p style={{ fontWeight: "bold" }}>{pkg[1]}</p>
              <h3 style={{ color: "green" }}>{pkg[2]}</h3>

              <button onClick={() => startOrder(pkg)} style={buttonStyle}>
                Order Now
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const pageStyle = {
  fontFamily: "Arial",
  textAlign: "center",
  padding: "50px 20px",
};

const inputStyle = {
  display: "block",
  margin: "12px auto",
  padding: "14px",
  width: "320px",
  maxWidth: "90%",
  border: "1px solid #ccc",
  borderRadius: "6px",
};

const buttonStyle = {
  background: "green",
  color: "#fff",
  padding: "12px 22px",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer",
  marginTop: "10px",
};

const greenHeadline = {
  color: "green",
  fontSize: "42px",
  fontWeight: "bold",
  lineHeight: "1.3",
  maxWidth: "950px",
  margin: "0 auto 20px",
};

const redHeadline = {
  color: "red",
  fontSize: "42px",
  fontWeight: "bold",
  lineHeight: "1.3",
  maxWidth: "950px",
  margin: "0 auto 20px",
};

const greenText = {
  color: "green",
  fontSize: "28px",
  lineHeight: "1.5",
  maxWidth: "900px",
  margin: "0 auto",
};

const flexWrap = {
  display: "flex",
  justifyContent: "center",
  flexWrap: "wrap",
  gap: "20px",
};

const videoStyle = {
  width: "320px",
  maxWidth: "90%",
  margin: "10px",
};

const testimonyCard = {
  width: "320px",
  background: "#fff",
  border: "2px solid #000",
  borderRadius: "8px",
  padding: "10px",
};

const productCard = {
  background: "#fff",
  width: "230px",
  padding: "15px",
  borderRadius: "12px",
  boxShadow: "0 5px 15px rgba(0,0,0,0.15)",
};