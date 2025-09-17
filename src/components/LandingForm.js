// // import React, { useState } from "react";
// // import "./LandingForm.css";

// // function LandingForm() {
// //   const [formData, setFormData] = useState({
// //     name: "",
// //     phone: "",
// //     state: "",
// //     pincode: "",
// //     address: "",
// //     landmark: "",
// //   });

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData({ ...formData, [name]: value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     try {
// //       await fetch(
// //         "https://script.google.com/macros/s/AKfycbzw6u1cA-geCLGaa_GaxKIwAV_k0nyIPXPBftIMkwAxrpRm6WsMkFtgCDbrj87F7vn0Gg/exec", // replace with your script link
// //         {
// //           method: "POST",
// //           body: JSON.stringify(formData),
// //           headers: {
// //             "Content-Type": "application/json",
// //           },
// //           mode: "no-cors", // ✅ Important for silent submit
// //         }
// //       );

// //       alert("Form submitted successfully!");

// //       setFormData({
// //         name: "",
// //         phone: "",
// //         state: "",
// //         pincode: "",
// //         address: "",
// //         landmark: "",
// //       });
// //     } catch (error) {
// //       alert("Error: " + error.message);
// //     }
// //   };

// //   return (
// //     <form className="landing-form" onSubmit={handleSubmit}>
// //       <h2>Customer Information</h2>

// //       <label>
// //         Name:
// //         <input
// //           type="text"
// //           name="name"
// //           value={formData.name}
// //           onChange={handleChange}
// //           required
// //         />
// //       </label>

// //       <label>
// //         Phone Number:
// //         <input
// //           type="tel"
// //           name="phone"
// //           value={formData.phone}
// //           onChange={handleChange}
// //           required
// //         />
// //       </label>

// //       <label>
// //         State / Union Territory:
// //         <select
// //           name="state"
// //           value={formData.state}
// //           onChange={handleChange}
// //           required
// //         >
// //           <option value="">-- Select State / UT --</option>
// //           {/* ✅ All States + UT */}
// //           <option value="Andhra Pradesh">Andhra Pradesh</option>
// //           <option value="Arunachal Pradesh">Arunachal Pradesh</option>
// //           <option value="Assam">Assam</option>
// //           <option value="Bihar">Bihar</option>
// //           <option value="Chhattisgarh">Chhattisgarh</option>
// //           <option value="Goa">Goa</option>
// //           <option value="Gujarat">Gujarat</option>
// //           <option value="Haryana">Haryana</option>
// //           <option value="Himachal Pradesh">Himachal Pradesh</option>
// //           <option value="Jharkhand">Jharkhand</option>
// //           <option value="Karnataka">Karnataka</option>
// //           <option value="Kerala">Kerala</option>
// //           <option value="Madhya Pradesh">Madhya Pradesh</option>
// //           <option value="Maharashtra">Maharashtra</option>
// //           <option value="Manipur">Manipur</option>
// //           <option value="Meghalaya">Meghalaya</option>
// //           <option value="Mizoram">Mizoram</option>
// //           <option value="Nagaland">Nagaland</option>
// //           <option value="Odisha">Odisha</option>
// //           <option value="Punjab">Punjab</option>
// //           <option value="Rajasthan">Rajasthan</option>
// //           <option value="Sikkim">Sikkim</option>
// //           <option value="Tamil Nadu">Tamil Nadu</option>
// //           <option value="Telangana">Telangana</option>
// //           <option value="Tripura">Tripura</option>
// //           <option value="Uttar Pradesh">Uttar Pradesh</option>
// //           <option value="Uttarakhand">Uttarakhand</option>
// //           <option value="West Bengal">West Bengal</option>
// //           <option value="Andaman and Nicobar Islands">
// //             Andaman and Nicobar Islands
// //           </option>
// //           <option value="Chandigarh">Chandigarh</option>
// //           <option value="Dadra and Nagar Haveli and Daman and Diu">
// //             Dadra and Nagar Haveli and Daman and Diu
// //           </option>
// //           <option value="Delhi">Delhi</option>
// //           <option value="Jammu and Kashmir">Jammu and Kashmir</option>
// //           <option value="Ladakh">Ladakh</option>
// //           <option value="Lakshadweep">Lakshadweep</option>
// //           <option value="Puducherry">Puducherry</option>
// //         </select>
// //       </label>

// //       <label>
// //         Pin Code:
// //         <input
// //           type="number"
// //           name="pincode"
// //           value={formData.pincode}
// //           onChange={handleChange}
// //           required
// //         />
// //       </label>

// //       <label>
// //         Address:
// //         <textarea
// //           name="address"
// //           value={formData.address}
// //           onChange={handleChange}
// //           required
// //         />
// //       </label>

// //       <label>
// //         Landmark:
// //         <input
// //           type="text"
// //           name="landmark"
// //           value={formData.landmark}
// //           onChange={handleChange}
// //         />
// //       </label>

// //       <button type="submit">Submit</button>
// //     </form>
// //   );
// // }

// //export default LandingForm;


// import React, { useState } from "react";
// import "./LandingForm.css";

// function LandingForm() {
//   const [formData, setFormData] = useState({
//     serialNo: "",
//     name: "",
//     phone: "",
//     state: "",
//     city: "",
//     pincode: "",
//     address: "",
//     calf: "",
//     cow: "",
//     buffalo: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     alert("Form submitted successfully!");

//     try {
//       await fetch(
//         "https://script.google.com/macros/s/AKfycbyJcVaiBY1nYK5B-SK71ZHAGwxv9o7M5P-FzAc9L3PhgqST2XiaFfij42XdDP6wGo_NtQ/exec", 
//         {
//           method: "POST",
//           body: JSON.stringify(formData),
//           headers: {
//             "Content-Type": "application/json",
//           },
//           mode: "no-cors", 
//         }
//       );

//       // alert("Form submitted successfully!");
      

//       setFormData({
//         serialNo: "",
//         name: "",
//         phone: "",
//         state: "",
//         city: "",
//         pincode: "",
//         address: "",
//         calf: "",
//         cow: "",
//         buffalo: "",
//       });
//     } catch (error) {
//       alert("Error: " + error.message);
//     }
//   };

//   return (
//     <form className="landing-form" onSubmit={handleSubmit}>
//       <h2>Farmer Information Form</h2>

//       <div className="form-grid">
//         <label>
//           Serial No / क्रम संख्या:
//           <input
//             type="text"
//             name="serialNo"
//             value={formData.serialNo}
//             onChange={handleChange}
//             required

//           />
//         </label>

//         <label>
//           Name / नाम:
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//           />
//         </label>

//         <label>
//           Phone Number / फ़ोन नंबर:
//           <input
//             type="number"
//             name="phone"
//             value={formData.phone}
//             onChange={handleChange}
//             required
//           />
//         </label>

//         <label>
//           State / राज्य:
//           <select
//             name="state"
//             value={formData.state}
//             onChange={handleChange}
//             // required
//           >
//             <option value="">-- Select State / राज्य चुनें --</option>
//             <option value="Andhra Pradesh">Andhra Pradesh / आंध्र प्रदेश</option>
//             <option value="Arunachal Pradesh">Arunachal Pradesh / अरुणाचल प्रदेश</option>
//             <option value="Assam">Assam / असम</option>
//             <option value="Bihar">Bihar / बिहार</option>
//             <option value="Chhattisgarh">Chhattisgarh / छत्तीसगढ़</option>
//             <option value="Goa">Goa / गोवा</option>
//             <option value="Gujarat">Gujarat / गुजरात</option>
//             <option value="Haryana">Haryana / हरियाणा</option>
//             <option value="Himachal Pradesh">Himachal Pradesh / हिमाचल प्रदेश</option>
//             <option value="Jharkhand">Jharkhand / झारखंड</option>
//             <option value="Karnataka">Karnataka / कर्नाटक</option>
//             <option value="Kerala">Kerala / केरल</option>
//             <option value="Madhya Pradesh">Madhya Pradesh / मध्य प्रदेश</option>
//             <option value="Maharashtra">Maharashtra / महाराष्ट्र</option>
//             <option value="Punjab">Punjab / पंजाब</option>
//             <option value="Rajasthan">Rajasthan / राजस्थान</option>
//             <option value="Tamil Nadu">Tamil Nadu / तमिलनाडु</option>
//             <option value="Telangana">Telangana / तेलंगाना</option>
//             <option value="Uttar Pradesh">Uttar Pradesh / उत्तर प्रदेश</option>
//             <option value="Uttarakhand">Uttarakhand / उत्तराखंड</option>
//             <option value="West Bengal">West Bengal / पश्चिम बंगाल</option>
//             <option value="Delhi">Delhi / दिल्ली</option>
//             <option value="Jammu and Kashmir">Jammu & Kashmir / जम्मू और कश्मीर</option>
//             <option value="Ladakh">Ladakh / लद्दाख</option>
//             <option value="Puducherry">Puducherry / पुडुचेरी</option>
//           </select>
//         </label>

//         <label>
//           City / शहर:
//           <input
//             type="text"
//             name="city"
//             value={formData.city}
//             onChange={handleChange}
//             // required
//           />
//         </label>

//         <label>
//           Pin Code / पिन कोड:
//           <input
//             type="number"
//             name="pincode"
//             value={formData.pincode}
//             onChange={handleChange}
//             // required
//           />
//         </label>

//         <label className="full-width">
//           Address / पता:
//           <textarea
//             name="address"
//             value={formData.address}
//             onChange={handleChange}
//            // required
//           />
//         </label>

//         <label>
//           Total Calves / बछड़ों की संख्या:
//           <input
//             type="number"
//             name="calf"
//             value={formData.calf}
//             onChange={handleChange}
//           />
//         </label>

//         <label>
//           Total Cows / गायों की संख्या:
//           <input
//             type="number"
//             name="cow"
//             value={formData.cow}
//             onChange={handleChange}
//           />
//         </label>

//         <label>
//           Total Buffaloes / भैंसों की संख्या:
//           <input
//             type="number"
//             name="buffalo"
//             value={formData.buffalo}
//             onChange={handleChange}
//           />
//         </label>
//       </div>

//       <button type="submit">Submit / सबमिट करें</button>
//     </form>
//   );
// }

// export default LandingForm;











// // import React, { useState } from "react";
// // import "./LandingForm.css";

// // function LandingForm() {
// //   const [formData, setFormData] = useState({
// //     serialNo: "",
// //     name: "",
// //     phone: "",
// //     state: "",
// //     city: "",
// //     pincode: "",
// //     address: "",
// //     calf: "",
// //     cow: "",
// //     buffalo: "",
// //   });

// //   const [message, setMessage] = useState(""); // success / error message
// //   const [error, setError] = useState(false); // flag for error

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData({ ...formData, [name]: value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     // check empty serial number
// //     if (!formData.serialNo.trim()) {
// //       setMessage("⚠️ Serial No is required!");
// //       setError(true);
// //       return;
// //     }

// //     try {
// //       const response = await fetch(
// //         "https://script.google.com/macros/s/AKfycbyWxCeefrTmcHVfcCWt7-HzsnWglDGEXcRDYyesEQ_HwNAX7alifWYQWd1VTeoCzCWz/exec",
// //         {
// //           method: "POST",
// //           body: JSON.stringify(formData),
// //           headers: {
// //             "Content-Type": "application/json",
// //           },
// //         }
// //       );

// //       const result = await response.json();

// //       if (result.status === "error") {
// //         setMessage("❌ " + result.message);
// //         setError(true);
// //       } else {
// //         setMessage("✅ " + result.message);
// //         setError(false);

// //         // reset form
// //         setFormData({
// //           serialNo: "",
// //           name: "",
// //           phone: "",
// //           state: "",
// //           city: "",
// //           pincode: "",
// //           address: "",
// //           calf: "",
// //           cow: "",
// //           buffalo: "",
// //         });
// //       }
// //     } catch (err) {
// //       setMessage("❌ Failed to submit form: " + err.message);
// //       setError(true);
// //     }
// //   };

// //   return (
// //     <form className="landing-form" onSubmit={handleSubmit}>
// //       <h2>Farmer Information Form</h2>

// //       {message && (
// //         <p style={{ color: error ? "red" : "green", fontWeight: "bold" }}>
// //           {message}
// //         </p>
// //       )}

// //       <div className="form-grid">
// //         <label>
// //           Serial No / क्रम संख्या: <span style={{ color: "red" }}>*</span>
// //           <input
// //             type="text"
// //             name="serialNo"
// //             value={formData.serialNo}
// //             onChange={handleChange}
// //             required
// //           />
// //         </label>

// //         <label>
// //           Name / नाम:
// //           <input
// //             type="text"
// //             name="name"
// //             value={formData.name}
// //             onChange={handleChange}
// //             required
// //           />
// //         </label>

// //         <label>
// //           Phone Number / फ़ोन नंबर:
// //           <input
// //             type="number"
// //             name="phone"
// //             value={formData.phone}
// //             onChange={handleChange}
// //             required
// //           />
// //         </label>

// //         <label>
// //           State / राज्य:
// //           <input
// //             type="text"
// //             name="state"
// //             value={formData.state}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label>
// //           City / शहर:
// //           <input
// //             type="text"
// //             name="city"
// //             value={formData.city}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label>
// //           Pin Code / पिन कोड:
// //           <input
// //             type="number"
// //             name="pincode"
// //             value={formData.pincode}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label className="full-width">
// //           Address / पता:
// //           <textarea
// //             name="address"
// //             value={formData.address}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label>
// //           Total Calves / बछड़ों की संख्या:
// //           <input
// //             type="number"
// //             name="calf"
// //             value={formData.calf}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label>
// //           Total Cows / गायों की संख्या:
// //           <input
// //             type="number"
// //             name="cow"
// //             value={formData.cow}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label>
// //           Total Buffaloes / भैंसों की संख्या:
// //           <input
// //             type="number"
// //             name="buffalo"
// //             value={formData.buffalo}
// //             onChange={handleChange}
// //           />
// //         </label>
// //       </div>

// //       <button type="submit">Submit / सबमिट करें</button>
// //     </form>
// //   );
// // }

// // export default LandingForm;





// // import React, { useState } from "react";
// // import "./LandingForm.css";

// // function LandingForm() {
// //   const [formData, setFormData] = useState({
// //     serialNo: "",
// //     name: "",
// //     phone: "",
// //     state: "",
// //     city: "",
// //     pincode: "",
// //     address: "",
// //     calf: "",
// //     cow: "",
// //     buffalo: "",
// //   });

// //   const [message, setMessage] = useState("");
// //   const [error, setError] = useState(false);

// //   const handleChange = (e) => {
// //     const { name, value } = e.target;
// //     setFormData({ ...formData, [name]: value });
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
     
   

// //     if (!formData.serialNo.trim()) {
// //       setMessage("⚠️ Serial No is required!");
// //       setError(true);
// //       return;
// //     }

// //     try {
// //       const response = await fetch(
// //         "https://script.google.com/macros/s/AKfycbz2Tjwh8kCckLVwsJSZ6chBhS7p5Ch6_fJHJTAZrmaH32WxckSC6wOZzA3D-4IgaZsX/exec",
// //         {
// //           method: "POST",
// //           body: JSON.stringify(formData),
// //           headers: { "Content-Type": "application/json" },
// //         }
// //       );

// //       const result = await response.json();

// //       if (result.status === "error") {
// //         setMessage("❌ " + result.message);
// //         setError(true);
// //       } else {
// //         setMessage("✅ " + result.message);
// //         setError(false);

// //         setFormData({
// //           serialNo: "",
// //           name: "",
// //           phone: "",
// //           state: "",
// //           city: "",
// //           pincode: "",
// //           address: "",
// //           calf: "",
// //           cow: "",
// //           buffalo: "",
// //         });
// //       }
// //     } catch (err) {
// //       setMessage("❌ Failed to submit form: " + err.message);
// //       setError(true);
// //     }
// //   };

// //   return (
// //     <form className="landing-form" onSubmit={handleSubmit}>
// //       <h2>Farmer Information Form</h2>

// //       {message && (
// //         <p style={{ color: error ? "red" : "green", fontWeight: "bold" }}>
// //           {message}
// //         </p>
// //       )}

// //       <div className="form-grid">
// //         <label>
// //           Serial No / क्रम संख्या: <span style={{ color: "red" }}>*</span>
// //           <input
// //             type="text"
// //             name="serialNo"
// //             value={formData.serialNo}
// //             onChange={handleChange}
// //             required
// //           />
// //         </label>

// //         <label>
// //           Name / नाम:
// //           <input
// //             type="text"
// //             name="name"
// //             value={formData.name}
// //             onChange={handleChange}
// //             required
// //           />
// //         </label>

// //         <label>
// //           Phone Number / फ़ोन नंबर:
// //           <input
// //             type="number"
// //             name="phone"
// //             value={formData.phone}
// //             onChange={handleChange}
// //             required
// //           />
// //         </label>

// //         <label>
// //           State / राज्य:
// //           <select
// //             name="state"
// //             value={formData.state}
// //             onChange={handleChange}
// //             required
// //           >
// //             <option value="">-- Select State / राज्य चुनें --</option>
// //             <option value="Andhra Pradesh">Andhra Pradesh / आंध्र प्रदेश</option>
// //             <option value="Arunachal Pradesh">Arunachal Pradesh / अरुणाचल प्रदेश</option>
// //             <option value="Assam">Assam / असम</option>
// //             <option value="Bihar">Bihar / बिहार</option>
// //             <option value="Chhattisgarh">Chhattisgarh / छत्तीसगढ़</option>
// //             <option value="Goa">Goa / गोवा</option>
// //             <option value="Gujarat">Gujarat / गुजरात</option>
// //             <option value="Haryana">Haryana / हरियाणा</option>
// //             <option value="Himachal Pradesh">Himachal Pradesh / हिमाचल प्रदेश</option>
// //             <option value="Jharkhand">Jharkhand / झारखंड</option>
// //             <option value="Karnataka">Karnataka / कर्नाटक</option>
// //             <option value="Kerala">Kerala / केरल</option>
// //             <option value="Madhya Pradesh">Madhya Pradesh / मध्य प्रदेश</option>
// //             <option value="Maharashtra">Maharashtra / महाराष्ट्र</option>
// //             <option value="Punjab">Punjab / पंजाब</option>
// //             <option value="Rajasthan">Rajasthan / राजस्थान</option>
// //             <option value="Tamil Nadu">Tamil Nadu / तमिलनाडु</option>
// //             <option value="Telangana">Telangana / तेलंगाना</option>
// //             <option value="Uttar Pradesh">Uttar Pradesh / उत्तर प्रदेश</option>
// //             <option value="Uttarakhand">Uttarakhand / उत्तराखंड</option>
// //             <option value="West Bengal">West Bengal / पश्चिम बंगाल</option>
// //             <option value="Delhi">Delhi / दिल्ली</option>
// //             <option value="Jammu and Kashmir">Jammu & Kashmir / जम्मू और कश्मीर</option>
// //             <option value="Ladakh">Ladakh / लद्दाख</option>
// //             <option value="Puducherry">Puducherry / पुडुचेरी</option>
// //           </select>
// //         </label>

// //         <label>
// //           City / शहर:
// //           <input
// //             type="text"
// //             name="city"
// //             value={formData.city}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label>
// //           Pin Code / पिन कोड:
// //           <input
// //             type="number"
// //             name="pincode"
// //             value={formData.pincode}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label className="full-width">
// //           Address / पता:
// //           <textarea
// //             name="address"
// //             value={formData.address}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label>
// //           Total Calves / बछड़ों की संख्या:
// //           <input
// //             type="number"
// //             name="calf"
// //             value={formData.calf}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label>
// //           Total Cows / गायों की संख्या:
// //           <input
// //             type="number"
// //             name="cow"
// //             value={formData.cow}
// //             onChange={handleChange}
// //           />
// //         </label>

// //         <label>
// //           Total Buffaloes / भैंसों की संख्या:
// //           <input
// //             type="number"
// //             name="buffalo"
// //             value={formData.buffalo}
// //             onChange={handleChange}
// //           />
// //         </label>
// //       </div>

// //       <button type="submit">Submit / सबमिट करें</button>
// //     </form>
// //   );
// // }

// // export default LandingForm;





// import React, { useState } from "react";
// import "./LandingForm.css";

// function LandingForm() {
//   const [formData, setFormData] = useState({
//     serialNo: "",
//     name: "",
//     phone: "",
//     state: "",
//     city: "",
//     pincode: "",
//     address: "",
//     calf: "",
//     cow: "",
//     buffalo: "",
//   });

//   const [message, setMessage] = useState("");
//   const [error, setError] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!formData.serialNo.trim()) {
//       setMessage("⚠️ Serial No is required!");
//       setError(true);
//       return;
//     }

//     try {
//       const response = await fetch(
//         "https://script.google.com/macros/s/AKfycbxbkp0-rdAjIxa16i0vP9Dc0wFnng5Igrr04AX0A7-f_GcCIehV-C34rxjo2Mf9EZNs4Q/exec", // replace with your URL
//         {
//           method: "POST",
//           body: JSON.stringify(formData),
//           headers: { "Content-Type": "application/json" },
//         }
//       );

//       const result = await response.json();

//       if (result.status === "error") {
//         setMessage("❌ " + result.message);
//         setError(true);
//       } else {
//         setMessage("✅ " + result.message);
//         setError(false);

//         // Reset form after success
//         setFormData({
//           serialNo: "",
//           name: "",
//           phone: "",
//           state: "",
//           city: "",
//           pincode: "",
//           address: "",
//           calf: "",
//           cow: "",
//           buffalo: "",
//         });
//       }
//     } catch (err) {
//       setMessage("❌ Failed to submit form: " + err.message);
//       setError(true);
//     }
//   };

//   return (
//     <form className="landing-form" onSubmit={handleSubmit}>
//       <h2>Farmer Information Form</h2>

//       {message && (
//         <p style={{ color: error ? "red" : "green", fontWeight: "bold" }}>
//           {message}
//         </p>
//       )}

//       <div className="form-grid">
//         <label>
//           Serial No / क्रम संख्या: <span style={{ color: "red" }}>*</span>
//           <input
//             type="text"
//             name="serialNo"
//             value={formData.serialNo}
//             onChange={handleChange}
//             required
//           />
//         </label>

//         <label>
//           Name / नाम:
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//           />
//         </label>

//         <label>
//           Phone Number / फ़ोन नंबर:
//           <input
//             type="number"
//             name="phone"
//             value={formData.phone}
//             onChange={handleChange}
//             required
//           />
//         </label>

//         <label>
//           State / राज्य:
//           <select
//             name="state"
//             value={formData.state}
//             onChange={handleChange}
//             required
//           >
//             <option value="">-- Select State / राज्य चुनें --</option>
//             <option value="Andhra Pradesh">Andhra Pradesh / आंध्र प्रदेश</option>
//             <option value="Arunachal Pradesh">Arunachal Pradesh / अरुणाचल प्रदेश</option>
//             <option value="Assam">Assam / असम</option>
//             <option value="Bihar">Bihar / बिहार</option>
//             <option value="Chhattisgarh">Chhattisgarh / छत्तीसगढ़</option>
//             <option value="Goa">Goa / गोवा</option>
//             <option value="Gujarat">Gujarat / गुजरात</option>
//             <option value="Haryana">Haryana / हरियाणा</option>
//             <option value="Himachal Pradesh">Himachal Pradesh / हिमाचल प्रदेश</option>
//             <option value="Jharkhand">Jharkhand / झारखंड</option>
//             <option value="Karnataka">Karnataka / कर्नाटक</option>
//             <option value="Kerala">Kerala / केरल</option>
//             <option value="Madhya Pradesh">Madhya Pradesh / मध्य प्रदेश</option>
//             <option value="Maharashtra">Maharashtra / महाराष्ट्र</option>
//             <option value="Punjab">Punjab / पंजाब</option>
//             <option value="Rajasthan">Rajasthan / राजस्थान</option>
//             <option value="Tamil Nadu">Tamil Nadu / तमिलनाडु</option>
//             <option value="Telangana">Telangana / तेलंगाना</option>
//             <option value="Uttar Pradesh">Uttar Pradesh / उत्तर प्रदेश</option>
//             <option value="Uttarakhand">Uttarakhand / उत्तराखंड</option>
//             <option value="West Bengal">West Bengal / पश्चिम बंगाल</option>
//             <option value="Delhi">Delhi / दिल्ली</option>
//             <option value="Jammu and Kashmir">Jammu & Kashmir / जम्मू और कश्मीर</option>
//             <option value="Ladakh">Ladakh / लद्दाख</option>
//             <option value="Puducherry">Puducherry / पुडुचेरी</option>
//           </select>
//         </label>

//         <label>
//           City / शहर:
//           <input
//             type="text"
//             name="city"
//             value={formData.city}
//             onChange={handleChange}
//           />
//         </label>

//         <label>
//           Pin Code / पिन कोड:
//           <input
//             type="number"
//             name="pincode"
//             value={formData.pincode}
//             onChange={handleChange}
//           />
//         </label>

//         <label className="full-width">
//           Address / पता:
//           <textarea
//             name="address"
//             value={formData.address}
//             onChange={handleChange}
//           />
//         </label>

//         <label>
//           Total Calves / बछड़ों की संख्या:
//           <input
//             type="number"
//             name="calf"
//             value={formData.calf}
//             onChange={handleChange}
//           />
//         </label>

//         <label>
//           Total Cows / गायों की संख्या:
//           <input
//             type="number"
//             name="cow"
//             value={formData.cow}
//             onChange={handleChange}
//           />
//         </label>

//         <label>
//           Total Buffaloes / भैंसों की संख्या:
//           <input
//             type="number"
//             name="buffalo"
//             value={formData.buffalo}
//             onChange={handleChange}
//           />
//         </label>
//       </div>

//       <button type="submit">Submit / सबमिट करें</button>
//     </form>
//   );
// }

// export default LandingForm;















// import React, { useState } from "react";
// import "./LandingForm.css";

// function LandingForm() {
//   const [formData, setFormData] = useState({
//     serialNo: "",
//     name: "",
//     phone: "",
//     state: "",
//     city: "",
//     pincode: "",
//     address: "",
//     calf: "",
//     cow: "",
//     buffalo: "",
//   });

//   const [message, setMessage] = useState(""); // feedback for user

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("Submitting...");

//     try {
//       const response = await fetch(
//         "https://script.google.com/macros/s/AKfycbxXFVnTjqX1eaWxg8JFPsAJtGZb-ms1g4SrRZMc11R25zoxFj8xBXwR0zFjcA5iE8zGEg/exec", // <-- Replace with your deployed Google Apps Script Web App URL
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(formData),
//         }
//       );

//       const result = await response.json();

//       if (result.status === "success") {
//         setMessage("✅ Form submitted successfully!");
//         setFormData({
//           serialNo: "",
//           name: "",
//           phone: "",
//           state: "",
//           city: "",
//           pincode: "",
//           address: "",
//           calf: "",
//           cow: "",
//           buffalo: "",
//         });
//       } else {
//         setMessage("⚠️ " + result.message);
//       }
//     } catch (error) {
//       setMessage("❌ Failed to submit form: " + error.message);
//     }
//   };

//   return (
//     <form className="landing-form" onSubmit={handleSubmit}>
//       <h2>Farmer Information Form</h2>

//       {message && <p className="message">{message}</p>}

//       <div className="form-grid">
//         <label>
//           Serial No / क्रम संख्या: *
//           <input
//             type="text"
//             name="serialNo"
//             value={formData.serialNo}
//             onChange={handleChange}
//             required
//           />
//         </label>

//         <label>
//           Name / नाम: *
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//           />
//         </label>

//         <label>
//           Phone Number / फ़ोन नंबर: *
//           <input
//             type="number"
//             name="phone"
//             value={formData.phone}
//             onChange={handleChange}
//             required
//           />
//         </label>

//         <label>
//           State / राज्य:
//           <select
//             name="state"
//             value={formData.state}
//             onChange={handleChange}
//           >
//             <option value="">-- Select State / राज्य चुनें --</option>
//             <option value="Andhra Pradesh">Andhra Pradesh / आंध्र प्रदेश</option>
//             <option value="Bihar">Bihar / बिहार</option>
//             <option value="Delhi">Delhi / दिल्ली</option>
//             <option value="Maharashtra">Maharashtra / महाराष्ट्र</option>
//             <option value="Punjab">Punjab / पंजाब</option>
//             <option value="Rajasthan">Rajasthan / राजस्थान</option>
//             <option value="Uttar Pradesh">Uttar Pradesh / उत्तर प्रदेश</option>
//             <option value="West Bengal">West Bengal / पश्चिम बंगाल</option>
//             {/* Add more states as needed */}
//           </select>
//         </label>

//         <label>
//           City / शहर:
//           <input
//             type="text"
//             name="city"
//             value={formData.city}
//             onChange={handleChange}
//           />
//         </label>

//         <label>
//           Pin Code / पिन कोड:
//           <input
//             type="number"
//             name="pincode"
//             value={formData.pincode}
//             onChange={handleChange}
//           />
//         </label>

//         <label className="full-width">
//           Address / पता:
//           <textarea
//             name="address"
//             value={formData.address}
//             onChange={handleChange}
//           />
//         </label>

//         <label>
//           Total Calves / बछड़ों की संख्या:
//           <input
//             type="number"
//             name="calf"
//             value={formData.calf}
//             onChange={handleChange}
//           />
//         </label>

//         <label>
//           Total Cows / गायों की संख्या:
//           <input
//             type="number"
//             name="cow"
//             value={formData.cow}
//             onChange={handleChange}
//           />
//         </label>

//         <label>
//           Total Buffaloes / भैंसों की संख्या:
//           <input
//             type="number"
//             name="buffalo"
//             value={formData.buffalo}
//             onChange={handleChange}
//           />
//         </label>
//       </div>

//       <button type="submit">Submit / सबमिट करें</button>
//     </form>
//   );
// }

// export default LandingForm;





// import React, { useState } from "react";

// export default function TestAPI() {
//   const [message, setMessage] = useState("");

//   const testAPI = async () => {
//     try {
//       const res = await fetch("https://script.google.com/macros/s/AKfycbxXFVnTjqX1eaWxg8JFPsAJtGZb-ms1g4SrRZMc11R25zoxFj8xBXwR0zFjcA5iE8zGEg/exec");
//       const data = await res.json();
//       setMessage(JSON.stringify(data));
//     } catch (err) {
//       setMessage("Error: " + err.message);
//     }
//   };

//   return (
//     <div>
//       <button onClick={testAPI}>Test Google Sheet API</button>
//       <p>{message}</p>
//     </div>
//   );
// }





import React, { useState } from "react";
import "./LandingForm.css";

const WEBAPP_URL =
  "https://script.google.com/macros/s/AKfycbzInBhdknIcd6fRjxeGx1YXpZ0Ax6n8VdTdEsHOGTdAnkGwJDFuaZkDZT8be5Y-VXJb/exec";

const INDIAN_STATES = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
  "Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
  "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland",
  "Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal",
  // UTs
  "Andaman and Nicobar Islands","Chandigarh","Dadra and Nagar Haveli and Daman and Diu",
  "Delhi","Jammu and Kashmir","Ladakh","Lakshadweep","Puducherry"
];

export default function LandingForm() {
  const [formData, setFormData] = useState({
    serialNo: "",
    name: "",
    phone: "",
    state: "",
    city: "",
    pincode: "",
    address: "",
    calf: "",
    cow: "",
    buffalo: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // client-side guard
    if (!formData.serialNo.trim()) {
      setError("Serial No is required.");
      return;
    }

    setSubmitting(true);
    try {
      // ✅ Send as URL-encoded (CORS-safe, no preflight)
      const params = new URLSearchParams();
      Object.entries(formData).forEach(([k, v]) =>
        params.append(k, v == null ? "" : String(v))
      );

      const res = await fetch(WEBAPP_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: params.toString(),
      });

      const text = await res.text(); 
      let result;
      try {
        result = JSON.parse(text);
      } catch {
        throw new Error("Server returned non-JSON: " + text.slice(0, 200));
      }

      if (result.status === "error") {
        setError(result.message || "Submission failed.");
    
      } else {
        setSuccess(result.message || "Submitted!");
        setFormData({
          serialNo: "",
          name: "",
          phone: "",
          state: "",
          city: "",
          pincode: "",
          address: "",
          calf: "",
          cow: "",
          buffalo: "",
        });
      }
    } catch (err) {
      setError("❌ Failed to submit form: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="landing-form" onSubmit={handleSubmit}>
      <h2>Farmer Information Form</h2>

      {error && <p style={{ color: "red", marginTop: 0 }}>{error}</p>}
      {success && <p style={{ color: "green", marginTop: 0 }}>{success}</p>}

      <div className="form-grid">
        <label>
          Serial No / क्रम संख्या: <span style={{ color: "red" }}>*</span>
          <input
            type="text"
            name="serialNo"
            value={formData.serialNo}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Name / नाम: <span style={{ color: "red" }}>*</span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Phone Number / फ़ोन नंबर: <span style={{ color: "red" }}>*</span>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          State / राज्य:
          <select name="state" value={formData.state} onChange={handleChange}>
            <option value="">-- Select State / राज्य चुनें --</option>
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </label>
       
        <label>
          City / शहर:
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
          />
        </label>

        <label>
          Pin Code / पिन कोड:
          <input
            type="text"
            name="pincode"
            value={formData.pincode}
            onChange={handleChange}
          />
        </label>

        <label className="full-width">
          Address / पता:
          <textarea
            name="address"
            value={formData.address}
            onChange={handleChange}
          />
        </label>
       
        <label>
          Total Calves / बछड़ों की संख्या:
          <input
            type="number"
            name="calf"
            value={formData.calf}
            onChange={handleChange}
          />
        </label>

        <label>
          Total Cows / गायों की संख्या:
          <input
            type="number"
            name="cow"
            value={formData.cow}
            onChange={handleChange}
          />
        </label>

        <label>
          Total Buffaloes / भैंसों की संख्या:
          <input
            type="number"
            name="buffalo"
            value={formData.buffalo}
            onChange={handleChange}
          />
        </label>
        
      </div>

      <button type="submit" disabled={submitting}>
        {submitting ? "Submitting..." : "Submit / सबमिट करें"}
      </button>
    </form>
  );
}
