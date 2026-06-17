import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("home");
  const [selectedPackage, setSelectedPackage] = useState("");

  const packages = [
    ["2 Bottles", "1 Month Dosage", "GHS 690"],
    ["4 Bottles", "2 Months Dosage", "GHS 1,290"],
    ["6 Bottles", "3 Months Dosage", "GHS 2000"],
    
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

        <form
  action="https://formsubmit.co/manuamodu22@gmail.com"
  method="POST"
>  <input type="hidden" name="_subject" value="New Moriphyll Order" />

        <input type="hidden" name="_captcha" value="false" />

        <input
  type="hidden"
  name="_next"
  value="https://otikoherbal.com"
/>

          <input type="hidden" name="form-name" value="moriphyl-order" />
          <input type="hidden" name="selected_package" value={selectedPackage} />

          <input name="full_name" required placeholder="Full Name" style={inputStyle} />
          <input name="phone_number" required placeholder="Phone Number" style={inputStyle} />
          <input name="whatsapp_number" required placeholder="WhatsApp Number" style={inputStyle} />
          <input name="delivery_address" required placeholder="Delivery Address / Location" style={inputStyle} />
          <input name="quantity" required type="number" placeholder="Quantity" style={inputStyle} />

          <button
            type="submit"
             style={buttonStyle}
            onClick={() => {
             if (window.fbq) {
           window.fbq("track", "Lead");
           }
          }}
            >
          Submit Order
            </button>
           </form>
          </div>
          );
            }

  return (
    <>
      {/* FIXED TOP HEADER */}
      <div style={fixedHeader}>
        Stop paying ridiculous prices for herbs that should be affordable. The only reason it cost more is because marketers keep adding their greedy markup. Today, you get the real deal: 6 packs for the price of 6.
      </div>

      <div
  style={{
    fontFamily: "Arial",
    textAlign: "center",
    paddingTop: "120px",
  }}
>
        {/* MAIN HEADLINE */}
     <section
  style={{
    background: "#fff",
    padding: "20px",
  }}
>
  <p
    style={{
      color: "green",
      fontSize: "18px",
      lineHeight: "1.7",
      maxWidth: "900px",
      margin: "0 auto",
      textAlign: "center",
      fontWeight: "bold",
    }}
  >
    Negative to HIV/AIDS in 3 Months with only 2 Bottles of Moriphyll capsules,
    this Capsule will Clear your Viral load and Restore your CD4 Level Naturally
    in 3 months or less depending on your viral load!
  </p>
</section>


        {/* CERTIFICATION LOGO IMAGE */}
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

        {/* CLIENT TEXT SECTION */}
        

        {/* VIDEO TESTIMONIALS */}
        <section style={{ background: "#111", color: "#fff", padding: "40px 20px" }}>
          <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
            Video Testimonials
          </h2>

          <video controls style={videoStyle}>
            <source src="/videos/video1.mp4" type="video/mp4" />
          </video>

          <video controls style={videoStyle}>
            <source src="/videos/video2.mp4" type="video/mp4" />
          </video>
        </section>

        {/* PICTURE TESTIMONIALS */}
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
                <img
                  src={`/images/${img}`}
                  alt={title}
                  style={{
                    width: "100%",
                    borderRadius: "6px",
                    marginTop: "10px",
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        {/* PRODUCT CLAIM SECTION */}
        <section style={{ background: "#fff", padding: "35px 20px" }}>
          <h2 style={{ color: "green", fontSize: "30px" }}>
           {/* ADD CLIENT PRODUCT CLAIM / STATEMENT HERE */}
          </h2>

          <div style={{ maxWidth: "850px", margin: "auto", lineHeight: "1.7" }}>
            <div style={{ marginTop: "20px" }}>
              <p style={{ fontSize: "22px", fontWeight: "900", color: "green", marginBottom: "5px" }}>
                QUALITY
              </p>

              <p style={{ fontSize: "18px", lineHeight: "1.7" }}>
                Our capsules are crafted with 100% certified organic ingredients, carefully selected for their quality and potency.
              </p>
            </div>

            <div style={{ marginTop: "20px" }}>
              <p style={{ fontSize: "22px", fontWeight: "900", color: "green", marginBottom: "5px" }}>
                FAST & EFFECTIVE RESULTS
              </p>

              <p style={{ fontSize: "18px", lineHeight: "1.7" }}>
                Our unique blend of organic herbs is formulated to support your body’s natural defense system. It helps strengthen immunity, promote deep internal cleansing, and assist the body in flushing out virus from areas such as the lymph nodes, gut, and overall system.
              </p>
            </div>
          </div>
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
    </>
  );
}

const fixedHeader = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  background: "#fff",
  padding: "15px",
  textAlign: "center",
  fontWeight: "bold",
  color: "green",
  fontSize: "14px",
  lineHeight: "1.5",
  zIndex: 1000,
  boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
};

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
  fontSize: "30px",
  fontWeight: "bold",
  lineHeight: "1.3",
  maxWidth: "950px",
  margin: "0 auto 15px",
};

const redHeadline = {
  color: "red",
  fontSize: "30px",
  fontWeight: "bold",
  lineHeight: "1.3",
  maxWidth: "950px",
  margin: "0 auto 15px",
};

const greenText = {
  color: "green",
  fontSize: "22px",
  lineHeight: "1.8",
  maxWidth: "900px",
  margin: "0 auto",
  textAlign: "center",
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
  borderRadius: "10px",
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