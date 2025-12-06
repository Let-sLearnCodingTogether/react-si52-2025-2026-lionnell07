import { useState, type ChangeEvent, type FormEvent } from "react";
import { Button, Form } from "react-bootstrap";
import ApiClient from "../../../../utils/ApiClient";
import { NavLink, useNavigate } from "react-router";


interface SignInForm {
  email: string;
  password: string;
}

function Signin() { 
  const navigate = useNavigate()
  const [IsLoading, setIsLoading] = useState(false)
  const [form, setForm] = useState<SignInForm>({
    email: "",
    password: "",
  });

  const onHandleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setForm({ ...form, [name]: value });
  };

 const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsLoading(true)

    try {
      const response = await ApiClient.post("/signin", form)
      console.log(response.data);

      if(response.status === 200) {
        // redirect user ke halaman movie
       localStorage.setItem("AuthToken", response.data.data.token)
       navigate("/list-movies"),{
        replace : true
       }
      }

    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false)
    }
  };

  return (
    <div className="container d-flex flex-column align-items-center justify-content-center vh-100">
      <div>
        <h4>SIGN IN</h4>

        <Form onSubmit={onSubmit}>
          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email</Form.Label>
            <Form.Control
              name="email"
              type="email"
              placeholder="email"
              value={form.email}
              onChange={onHandleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              name="password"
              type="password"
              placeholder="enter password"
              value={form.password}
              onChange={onHandleChange}
            />
          </Form.Group>

          <Button type="submit" variant="primary" disabled={IsLoading}>
            {IsLoading ? "loading..." : "Sign in"}
          
          </Button>

          <NavLink to="/" className="d-block mt-2">
          Sign up
        </NavLink>

        </Form>
      </div>
    </div>
  );
}

export default Signin;
