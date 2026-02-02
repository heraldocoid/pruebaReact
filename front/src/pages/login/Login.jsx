import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/authContext";
import "./login.scss";

const Login = () => {
  const [inputs, setInputs] = useState({
    username: "",
    password: "",
  });
  const [err, setErr] = useState(null);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setInputs((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  
  const { login } = useContext(AuthContext);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await login(inputs);
      navigate("/")
    } catch (err) {
      setErr(err.response.data);
    }
  };

  return (
    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="row shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: '900px', width: '100%' }}>
        <div
          className="col-md-6 d-none d-md-flex flex-column justify-content-center align-items-center text-white p-5"
          style={{ background: 'linear-gradient(135deg, #0d6efd, #6f42c1)' }}>
          <h2 className="fw-bold mb-3">¡Bienvenido de nuevo!</h2>
          <p className="text-center mb-4">Accede a tu cuenta y sigue conectado con tu comunidad</p>
          <Link to="/register">
            <button className="btn btn-outline-light px-4">Crear cuenta</button>
          </Link>
        </div>

        <div className="col-md-6 bg-white p-5">
          <h3 className="mb-4 fw-bold">Iniciar sesión</h3>

          <div className="mb-3">
            <label className="form-label">Correo electrónico</label>
            <input type="text" className="form-control" name="username" onChange={handleChange}/>
          </div>

          <div className="mb-4">
            <label className="form-label">Contraseña</label>
            <input type="password" className="form-control" name="password" onChange={handleChange}/>
          </div>

          <button onClick={handleLogin} className="btn btn-primary w-100 mb-3">Entrar</button>

          <div className="text-center">
            <small className="text-muted">¿No tienes cuenta?</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
