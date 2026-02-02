import { Link } from "react-router-dom";
import "./register.scss";
import { useState } from "react";
import axios from "axios";

const Register = () => {

  const [inputs, setInputs] = useState({
    "username" : "",
    "email" : "",
    "password" : "",
    "name" : "",
  });

  const [err, setErr] = useState(null);

  const handleChange = e =>{
    setInputs((prev) => ({...prev, [e.target.name]: e.target.value}));
  };

  const handleClick = async (e) =>{
    e.preventDefault();

    try{
      await axios.post("http://localhost:8800/api/auth/register", inputs);
    }catch(err){
      setErr(err.response.data);
    }
  };

  console.log(err);

  return (
    // <div className="register">
    //   <div className="card">
    //     <div className="left">
    //       <h1>Lama Social.</h1>
    //       <p>
    //         Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero cum,
    //         alias totam numquam ipsa exercitationem dignissimos, error nam,
    //         consequatur.
    //       </p>
    //       <span>Do you have an account?</span>
    //       <Link to="/login">
    //         <button>Login</button>
    //       </Link>
          
    //     </div>
    //     <div className="right">
    //       <h1>Register</h1>
    //       <form>
    //         <input type="text" placeholder="Username" name="username" onChange={handleChange}/>
    //         <input type="email" placeholder="Email" name="email" onChange={handleChange}/>
    //         <input type="password" placeholder="Password" name="password" onChange={handleChange}/>
    //         <input type="text" placeholder="Name" name="name" onChange={handleChange}/>
    //         {err && err}
    //         <button onClick={handleClick}>Register</button>
    //       </form>
    //     </div>
    //   </div>
    // </div>

    <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="row shadow-lg rounded-4 overflow-hidden" style={{ maxWidth: '900px', width: '100%' }}>
        <div className="col-md-6 bg-white p-5">
          <h3 className="mb-4 fw-bold">Crear cuenta</h3>

          <div className="mb-3">
            <label className="form-label">Nombre  de usuario</label>
            <input type="text" className="form-control" name="username" onChange={handleChange}/>
          </div>

          <div className="mb-3">
            <label className="form-label">Correo electrónico</label>
            <input type="email" className="form-control" name="email" onChange={handleChange}/>
          </div>

          <div className="mb-3">
            <label className="form-label">Nombre completo</label>
            <input type="text" className="form-control" name="name" onChange={handleChange}/>
          </div>

          <div className="mb-4">
            <label className="form-label">Contraseña</label>
            <input type="password" className="form-control" name="password" onChange={handleChange}/>
          </div>

          <button onClick={handleClick} className="btn btn-primary w-100">Registrarse</button>
        </div>

        <div className="col-md-6 d-none d-md-flex flex-column justify-content-center align-items-center text-white p-5"
          style={{ background: 'linear-gradient(135deg, #0d6efd, #6f42c1)' }}>
          <h2 className="fw-bold mb-3">¡Ya tienes cuenta?</h2>
          <p className="text-center mb-4">Inicia sesión y continúa conectado con tu comunidad</p>
          <Link to="/login">
            <button className="btn btn-outline-light px-4">Iniciar sesión</button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Register
