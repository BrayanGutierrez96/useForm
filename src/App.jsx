//Sin usar useForm hook
// import { useState, useEffect } from "react";

// import "./App.css";
// function App() {
//   const [nombre, setNombre] = useState("");

//   useEffect(()=>{
//     fetch("https://jsonplaceholder.typicode.com/users/1").then((res)=>{
//       return res.json();
//     }).then((res)=>{
//       console.log(res);
//     })
//   },[nombre])

//   return (
//     <div className="contenedor">
//       <form className="form">
//         <p className="title">Register </p>
//         <p className="message">Signup now and get full access to our app. </p>
//         <div className="flex">
//           <label>
//             <input className="input" type="text" onChange={(e)=>{setNombre(e.target.value)}}  />
//             <span>Firstname</span>
//           </label>

//           <label>
//             <input className="input" type="text" placeholder="" required="" />
//             <span>Lastname</span>
//           </label>
//         </div>

//         <label>
//           <input className="input" type="email" placeholder="" required="" />
//           <span>Email</span>
//         </label>

//         <label>
//           <input className="input" type="password" placeholder="" required="" />
//           <span>Password</span>
//         </label>
//         <label>
//           <input className="input" type="password" placeholder="" required="" />
//           <span>Confirm password</span>
//         </label>
//         <button className="submit">Submit</button>
//         <p className="signin">
//           Already have an acount ? <a href="#">Signin</a>{" "}
//         </p>
//       </form>
//     </div>
//   );
// }

// export default App;

//Utilizando useForm hook
import { useForm } from "react-hook-form";
import "./App.css";

function App() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm();

  const onSubmit = handleSubmit(() => {
    alert("Informacion enviada");
    reset();
  });

  return (
    <div className="contenedor">
      <form className="form" onSubmit={onSubmit}>
        <p className="title">Register </p>
        <p className="message">Signup now and get full access to our app. </p>
        <div className="flex">
          <label>
            <input
              className="input"
              type="text"
              {...register("primerNombre", {
                required: {
                  value: true,
                  message: "Primer nombre es requerido",
                },
                maxLength: {
                  value: 20,
                  message: "Primer nombre no puede tener mas de 20 caracteres",
                },
                minLength: {
                  value: 3,
                  message: "Primer nombre debe tener al menos 3 caracteres",
                },
              })}
            />
            <span>Primer nombre</span>
            {errors.primerNombre?.type === "required" && (
              <span>{errors.primerNombre.message}</span>
            )}
            {errors.primerNombre?.type === "maxLength" && (
              <span>{errors.primerNombre.message}</span>
            )}
            {errors.primerNombre?.type === "minLength" && (
              <span>{errors.primerNombre.message}</span>
            )}
          </label>

          <label>
            <input
              className="input"
              type="text"
              {...register("apellido", {
                required: true,
                maxLength: 20,
                minLength: 3,
              })}
            />
            <span>Lastname</span>
            {errors.apellido && <span>El apellido es requerido</span>}
          </label>
        </div>

        <label>
          <input
            className="input"
            type="email"
            {...register("email", {
              required: {
                value: true,
                message: "El correo es requerido",
              },
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "El correo ingresado no es valido",
              },
            })}
          />
          <span>Email</span>
          {errors.email?.type === "required" && (
            <span>{errors.email.message}</span>
          )}
          {errors.email?.type === "pattern" && (
            <span>{errors.email.message}</span>
          )}
        </label>

        <label>
          <input
            className="input"
            type="password"
            {...register("password", {
              required: {
                value: true,
                message: "La contraseña es requerida",
              },
            })}
          />
          <span>Password</span>
          {errors.password?.type === "required" && (
            <span>{errors.password.message}</span>
          )}
        </label>
        <label>
          <input
            className="input"
            type="password"
            {...register("confirmPassword", {
              required: {
                value: true,
                message: "La contraseña de confirmacion es requerida",
              },
              validate: (value) => {
                return (
                  value === watch("password") || "Las contraseñas no coinciden"
                );
              },
            })}
          />
          <span>Confirm password</span>
          {errors.confirmPassword?.type === "required" && (
            <span>{errors.confirmPassword.message}</span>
          )}
          {errors.confirmPassword?.type === "validate" && (
            <span>{errors.confirmPassword.message}</span>
          )}
        </label>
        <button className="submit">Submit</button>
        <p className="signin">
          Already have an acount ? <a href="#">Signin</a>
        </p>
      </form>
      <pre>{JSON.stringify(watch(), null, 2)}</pre>
    </div>
  );
}

export default App;
