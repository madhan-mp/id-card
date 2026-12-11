import { useState } from "react";
import Sample from "./Sample";
import "./Twowaybind.css";

function Twowaybind() {
  const [name, setName] = useState({
    companyName: "",
    companySlogan: "",
    name: "",
    position: "",
    mobile: "",
    email: "",
    website: "",
    address: ""
  });

  const handleChange = (e) => {
    const inputName = e.target.name; 
    const inputValue = e.target.value;
    setName((prev) => ({ ...prev, [inputName]: inputValue }));
  };

  const handleReset = () => {
    setName({
      companyName: "",
      companySlogan: "",
      name: "",
      position: "",
      mobile: "",
      email: "",
      website: "",
      address: ""
    });
  };

  return (
    <div className="container">
      <div className="formcon">
        <h1>Company Details Form</h1>
        <div className="form-grp"><label>Company Name</label>    
          <input type="text" name="companyName" placeholder="Company Name" value={name.companyName} onChange={handleChange} />
        </div>
        <div className="form-grp"><label>Company Slogan</label>  
          <input type="text" name="companySlogan" placeholder="Company Slogan" value={name.companySlogan} onChange={handleChange} />
        </div>
        <div className="form-grp"> <label>Name</label> 
          <input type="text" name="name" placeholder="Name" value={name.name} onChange={handleChange} />
        </div>
        <div className="form-grp"><label>Position</label> 
          <input type="text" name="position" placeholder="Position" value={name.position} onChange={handleChange} />
        </div>
        <div className="form-grp"><label>Mobile</label> 
          <input type="text" name="mobile" placeholder="Mobile" value={name.mobile} onChange={handleChange} />
        </div>
        <div className="form-grp"><label>Email</label> 
          <input type="text" name="email" placeholder="Email" value={name.email} onChange={handleChange} />
        </div>
        <div className="form-grp"><label>Website</label> 
          <input type="text" name="website" placeholder="Website" value={name.website} onChange={handleChange} /></div>
        <div className="form-grp"><label>Address</label> 
          <input type="text" name="address" placeholder="Address" value={name.address} onChange={handleChange} /></div>
        <button className="reset-btn" onClick={handleReset}>Reset</button>
        </div>
      <Sample data={name} />
    </div>
  );
}
export default Twowaybind;