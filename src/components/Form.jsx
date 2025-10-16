import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Form.css";

const Form = () => {
  const [formData, setFormData] = useState({
    name: "",
    learn: "",
    skills: "",
    instagram: "",
    linkedin: "",
    phone: "",
    email: "",
    about: "",
    image: null,
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((s) => ({ ...s, [name]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData((s) => ({ ...s, image: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const newUser = {
      ...formData,
      id: Date.now(),
      skills: formData.skills.split(",").map((s) => s.trim()).filter(Boolean),
      about: formData.about,
    };
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    navigate("/search", { state: { query: "all" } });
  };

  return (
    <section className="form-page">
      <form className="form" onSubmit={handleSubmit}>
        <div className="form-left">
          <label htmlFor="image-upload" className="image-upload-placeholder">
            {formData.image ? (
              <img src={formData.image} alt="Preview" className="uploaded-image" />
            ) : (
              <div className="upload-content">
                <span className="plus-icon">+</span>
                <p>Upload Image</p>
              </div>
            )}
          </label>
          <input
            id="image-upload"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </div>

        <div className="form-right">
          <div className="form-inner">
            <h2 className="form-title">Contribute Your Knowledge</h2>
            <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
            <input name="learn" placeholder="What do you want to learn?" value={formData.learn} onChange={handleChange} required />
            <input name="skills" placeholder="Skills you can teach (comma separated)" value={formData.skills} onChange={handleChange} required />
            <input name="instagram" placeholder="Instagram" value={formData.instagram} onChange={handleChange} />
            <input name="linkedin" placeholder="LinkedIn" value={formData.linkedin} onChange={handleChange} />
            <input name="phone" placeholder="Phone" value={formData.phone} onChange={handleChange} />
            <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
            <textarea name="about" placeholder="About" rows={4} value={formData.about} onChange={handleChange} />
            <button type="submit" className="btn btn-primary w-100">Submit</button>
          </div>
        </div>
        
      
      </form>
    </section>
  );
};

export default Form;
