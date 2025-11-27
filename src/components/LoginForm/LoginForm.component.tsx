import { useState } from "react";
import { LoginTitle } from "../LoginTitle/LoginTitle.component";

function LoginForm() {
const [title, setTitle]=useState('email')


  const handleSubmit = (e: any) => {
    e.preventDefault();
    setTitle(e.target.exampleFormControlInput1.value);
  };

  return (
    <>
      <LoginTitle titulo={title}/>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email address
          </label>
          <input
            type="email"
            className="form-control"
            id="exampleFormControlInput1"
            placeholder="name@example.com"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="texto" className="form-label">
            Example textarea
          </label>
          <textarea
            className="form-control"
            id="exampleFormControlTextarea1"
            rows={3}
          ></textarea>
        </div>
        <button onClick={() => user()}>Enviar</button>
      </form>
    </>
  );
}

function user() {
  console.log("holi");
}
export default LoginForm;
