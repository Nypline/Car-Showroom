import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [cars, setCars] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    brand: "",
    price: "",
    year: "",
  });

  const handleLogin = (e) => {
    e.preventDefault();
    const { user, pass } = e.target.elements;
    if (user.value === "admin" && pass.value === "1234") {
      setIsLoggedIn(true);
    } else {
      alert("Akses Ditolak! Gunakan admin/1234");
    }
  };

  useEffect(() => {
    if (isLoggedIn) fetchCars();
  }, [isLoggedIn]);

  const fetchCars = () => {
    fetch("http://localhost:5000/api/cars")
      .then((res) => res.json())
      .then(setCars);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      brand: form.brand,
      price: parseInt(form.price),
      year: parseInt(form.year),
    };

    const method = editId ? "PUT" : "POST";
    const url = editId
      ? `http://localhost:5000/api/cars/${editId}`
      : "http://localhost:5000/api/cars";

    try {
      const response = await fetch(url, {
        method: method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setForm({ name: "", brand: "", price: "", year: "" });
        setEditId(null);
        fetchCars();
        alert(editId ? "Unit diperbarui!" : "Unit berhasil ditambah!");
      } else {
        const errorData = await response.json();
        console.error("Server Error:", errorData);
        alert("Gagal menyimpan data ke server.");
      }
    } catch (err) {
      console.error("Network Error:", err);
      alert("Tidak dapat terhubung ke server backend.");
    }
  };

  const handleDelete = async (id) => {
    if (confirm("Hapus unit ini?")) {
      await fetch(`http://localhost:5000/api/cars/${id}`, { method: "DELETE" });
      fetchCars();
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="login-screen">
        <form className="glass login-card" onSubmit={handleLogin}>
          <h2>Nexus Login</h2>
          <p
            style={{
              color: "#94a3b8",
              fontSize: "0.9rem",
              marginBottom: "24px",
            }}
          >
            Sistem Manajemen Showroom
          </p>
          <input name="user" placeholder="Username" required />
          <input name="pass" type="password" placeholder="Password" required />
          <button className="btn-primary" type="submit">
            Sign In
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <h2>CAR SHOWROOM PRO</h2>
        <button onClick={() => setIsLoggedIn(false)} className="btn-logout">
          Logout
        </button>
      </nav>

      <div className="content-grid">
        <form className="glass form-container" onSubmit={handleSubmit}>
          <h3>{editId ? "Update Entry" : "New Unit Entry"}</h3>
          <input
            placeholder="Brand"
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            required
          />
          <input
            placeholder="Model Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Price (IDR)"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
          />
          <input
            placeholder="Release Year"
            type="number"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
            required
          />
          <button className="btn-primary" type="submit">
            {editId ? "Confirm Update" : "Add to Database"}
          </button>
        </form>

        <div className="list-container">
          {cars.map((car) => (
            <div key={car.id} className="glass car-item">
              <div className="car-info">
                <h4>
                  {car.brand} {car.name}
                </h4>
                <p>IDR {parseInt(car.price).toLocaleString()}</p>
                <small>Tahun Produksi: {car.year}</small>
              </div>
              <div className="btn-group">
                <button
                  onClick={() => {
                    setEditId(car.id);
                    setForm(car);
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(car.id)}
                  className="btn-del"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
